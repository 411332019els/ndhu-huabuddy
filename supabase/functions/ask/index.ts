// 東華僑伴：AI 回答（Supabase Edge Function → Gemini API）
// Gemini 金鑰存在 Supabase Secrets 的 GEMINI_API_KEY，不會出現在網頁原始碼裡。
// 部署：supabase functions deploy ask --no-verify-jwt

const MODEL = Deno.env.get("GEMINI_MODEL") ?? "gemini-3.5-flash-lite";
const FALLBACK = Deno.env.get("GEMINI_FALLBACK_MODEL") ?? "gemini-3.5-flash";
const KEY = Deno.env.get("GEMINI_API_KEY") ?? "";
// 只允許你的網站呼叫，例如 https://411332019els.github.io；留空表示不限制（只建議測試時用）
const ALLOW = Deno.env.get("ALLOWED_ORIGIN") ?? "";

const CATS = ["選課", "學分", "證件保險", "找誰幫忙", "交通", "志學街", "學長姐經驗", "其他"];

function cors(req: Request) {
  const origin = req.headers.get("origin");
  return {
    "Access-Control-Allow-Origin": ALLOW ? ALLOW.replace(/\/+$/, "") : (origin ?? "*"),
    "Access-Control-Allow-Headers": req.headers.get("access-control-request-headers") ?? "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin, Access-Control-Request-Headers",
  };
}
const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const headers = { ...cors(req), "Content-Type": "application/json" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (ALLOW && origin && origin !== ALLOW.replace(/\/+$/, "")) return new Response(JSON.stringify({ error: "origin not allowed" }), { status: 403, headers });
  if (!KEY) return new Response(JSON.stringify({ error: "GEMINI_API_KEY 未設定" }), { status: 500, headers });

  let body: any;
  try { body = await req.json(); } catch { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers }); }

  const question = clip(body.question, 500).trim();
  if (!question) return new Response(JSON.stringify({ error: "empty question" }), { status: 400, headers });
  const who = clip(body.who, 20);
  const bilingual = body.bilingual === true;
  const kb = (Array.isArray(body.kb) ? body.kb : []).slice(0, 300);
  const glossary = (Array.isArray(body.glossary) ? body.glossary : []).slice(0, 100);
  const kbText = kb.map((k: any) =>
    `[${clip(k.id, 20)}] (${clip(k.cat, 10)}｜適用：${(Array.isArray(k.tags) ? k.tags : ["全體"]).map((x: unknown) => clip(x, 10)).join("、")}｜查核日 ${clip(k.checked, 10)}) ${clip(k.t, 120)}：${clip(k.a, 2000)}${k.aen ? `\n   [English] ${clip(k.en, 120)}: ${clip(k.aen, 3000)}` : ""}`
  ).join("\n").slice(0, 150000);
  const glossText = glossary.map((g: any) => `${clip(g[0], 40)} = ${clip(g[1], 80)}`).join("\n");

  const system = `你是「僑伴」，國立東華大學（花蓮）給僑生、港澳生的生活與學業助理。
規則：
1. 只能根據下面的「東華知識庫」回答。知識庫沒有的，誠實說目前沒有這筆資料，並建議問國際事務處（03-8905119，issa@gms.ndhu.edu.tw）；不要編造日期、金額、店名、電話。
2. 用使用者提問的語言回答（中文一律繁體）。用英文回答時，優先採用知識庫裡的 [English] 版本內容與用詞。第一次出現的專有名詞，依「中英詞彙庫」在後面括號附上標準英文，例如：加退選（Add/Drop period）。${bilingual ? "\n   學生開啟了「中英對照」：先用繁體中文完整回答，再空一行用英文完整回答一次。" : ""}
3. 提問者身分：${who || "未提供"}。優先使用適用標籤符合此身分或「全體」的知識，並提醒只適用特定身分的規定。
4. 語氣親切像學長姐，簡潔，用短句或「• 」條列，不要用 Markdown 標題或 ** 粗體。
5. 規定類資訊提醒以學校最新公告為準。
6. 只輸出一個 JSON 物件：{"answer":"給學生看的回答","refs":["用到的知識庫id"],"cat":"${CATS.join("|")} 選一個","found":true或false（知識庫有沒有足夠資料回答）,"followups":["學生可能接著問、知識庫答得出來的 2 到 3 個短問題，用學生的語言"]}

中英詞彙庫：
${glossText}

東華知識庫：
${kbText}`;

  const hist = (Array.isArray(body.history) ? body.history : []).slice(-8)
    .filter((m: any) => m && (m.role === "user" || m.role === "assistant"))
    .map((m: any) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: clip(m.content, 2000) }] }));
  const contents = [...hist, { role: "user", parts: [{ text: question }] }];

  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents,
    generationConfig: { responseMimeType: "application/json", maxOutputTokens: 8192 },
  });
  // Gemini 忙碌（429/500/503）時自動重試，再不行就換備用模型
  const models = [...new Set([MODEL, FALLBACK].filter(Boolean))];
  let r: Response | null = null;
  outer: for (const m of models) {
    for (let i = 0; i < 2; i++) {
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
          body: payload,
          signal: AbortSignal.timeout(30000),
        });
      } catch (e) {
        console.warn("Gemini timeout", m, String(e).slice(0, 200));
        r = null;
        break;
      }
      if (r.ok) break outer;
      if (![429, 500, 503].includes(r.status)) break;
      console.warn("Gemini busy", m, r.status, "retry", i + 1);
      await new Promise((ok) => setTimeout(ok, 800 * (i + 1)));
    }
  }
  if (!r || !r.ok) {
    const t = r ? await r.text() : "";
    console.error("Gemini error", r?.status, t.slice(0, 500));
    return new Response(JSON.stringify({ error: "gemini " + (r?.status ?? "no response") }), { status: 502, headers });
  }
  const j = await r.json();
  const cand = j.candidates?.[0];
  const text = (cand?.content?.parts ?? []).filter((p: any) => !p.thought).map((p: any) => p.text ?? "").join("").trim();
  if (!text) {
    console.error("Gemini empty", JSON.stringify({ finish: cand?.finishReason, block: j.promptFeedback, usage: j.usageMetadata }).slice(0, 800));
    return new Response(JSON.stringify({ error: "empty answer: " + (cand?.finishReason ?? "unknown") }), { status: 502, headers });
  }
  let out: any;
  try { out = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, "")); } catch { out = { answer: text, refs: [], cat: "其他", found: true, followups: [] }; }
  if (typeof out !== "object" || out === null) out = { answer: String(out) };
  const ans = out.answer ?? out.Answer ?? out.response ?? out.text ?? out.reply ?? "";
  out.answer = typeof ans === "string" && ans.trim() ? ans : text;
  const ids = new Set(kb.map((k: any) => String(k.id)));
  const res = {
    answer: clip(out.answer, 6000),
    refs: (Array.isArray(out.refs) ? out.refs : []).map(String).filter((x: string) => ids.has(x)).slice(0, 6),
    cat: CATS.includes(out.cat) ? out.cat : "其他",
    found: out.found !== false,
    followups: (Array.isArray(out.followups) ? out.followups : []).map((x: unknown) => clip(x, 80)).slice(0, 3),
  };
  return new Response(JSON.stringify(res), { headers });
});
