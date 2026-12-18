/* 學生端和管理端共用的程式 */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => /^https:\/\//.test(u || "") ? u : "";
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

for (const k of BASE) { k.en = k.en || EN[k.id] || ""; k.tags = k.tags || TAGS[k.id] || ["全體"]; k.checked = k.checked || "2026-12-15"; k.aen = k.aen || AEN[k.id] || ""; }

const sb = (CONFIG.SUPABASE_URL && CONFIG.SUPABASE_KEY && window.supabase)
  ? window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY) : null;

/* 內建知識（kb.js）＋ 管理後台在 Supabase 新增／修改／刪除的知識 */
let OVER = {};
const kbAll = () => {
  const m = new Map(BASE.map(k => [k.id, { ...k, base: true }]));
  for (const [id, v] of Object.entries(OVER)) {
    if (v.deleted) m.delete(id);
    else {
      const b = m.get(id);
      const changed = !b || ["cat", "t", "en", "a", "aen", "src"].some(f => (v[f] || "") !== (b[f] || ""));
      m.set(id, { ...(b || {}), ...v, id, edited: changed });
    }
  }
  return [...m.values()];
};
async function loadOverrides() {
  if (!sb) return;
  const { data, error } = await sb.from("kb").select("*");
  if (error) { console.warn("讀取知識庫失敗", error.message); return; }
  OVER = {};
  for (const r of data) OVER[r.id] = { cat: r.cat, t: r.t, en: r.en || "", a: r.a, aen: r.aen || "", src: r.src || "", tags: r.tags || ["全體"], checked: r.checked || "", deleted: r.deleted };
}

/* 沒有 AI 時的關鍵字搜尋 */
function localAnswer(q) {
  const words = q.toLowerCase().split(/[\s，。？?！!、,]+/).filter(Boolean), g = [];
  for (const w of words) { if (/[一-鿿]/.test(w)) { for (let i = 0; i < w.length - 1; i++) g.push(w.slice(i, i + 2)); } else if (w.length > 2) g.push(w); }
  const sc = kbAll().map(k => { const t = (k.t + k.a + k.en + " " + (k.aen || "")).toLowerCase(); return [k, g.reduce((s, x) => s + (t.includes(x) ? 1 : 0), 0)]; })
    .filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 2);
  const en = !/[\u4e00-\u9fff]/.test(q);
  if (!sc.length) return { answer: en ? "(Offline mode) Nothing related was found in the knowledge base." : "（離線模式）知識庫裡找不到相關資料。", refs: [], cat: "其他", found: false, followups: [] };
  return { answer: (en ? "(Offline mode: AI is unavailable. Most relevant entries:)\n\n" : "（離線模式：AI 暫時無法使用，以下是知識庫最相關的資料）\n\n") + sc.map(([k]) => en && k.aen ? "• " + (k.en || k.t) + "\n" + k.aen : "• " + k.t + "\n" + k.a).join("\n\n"), refs: sc.map(([k]) => k.id), cat: sc[0][0].cat, found: true, followups: [] };
}
