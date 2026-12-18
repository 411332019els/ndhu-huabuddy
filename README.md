# 東華僑伴 QiaoPal

東華大學僑生、港澳生的雙語 AI 生活助理（期末專題）。

- `index.html`：學生端。依身分回答、中英對照、資料來源、你可能還想問、👍／👎、朗讀
- `admin.html`：知識庫管理。登入後可新增／編輯／刪除知識，查看提問統計、問題分類、待補知識缺口、過期資料

## 資安強化版更新步驟（2026/12/18）
1. `git pull`
2. Supabase → SQL Editor → 貼上 `supabase/security.sql` 全部內容 → Run（只要一次）
3. `npx supabase functions deploy ask --no-verify-jwt`
4. 網站按 Ctrl + Shift + R 測試

資安設計細節見 `SECURITY.md`。

## 架構

```
學生瀏覽器（GitHub Pages）
   │  問題 + 知識庫
   ▼
Supabase Edge Function「ask」 ──►  Gemini API（金鑰只存在這裡）
   │
Supabase 資料庫：kb（後台新增的知識）、logs（提問紀錄）
```

| 檔案 | 用途 |
|---|---|
| `config.js` | **唯一要改的檔**：填 Supabase 網址和 publishable key |
| `kb.js` | 內建 33 筆知識、英文標題、身分標籤、17 組中英詞彙 |
| `common.js` | 兩個頁面共用的程式 |
| `style.css` | 樣式 |
| `supabase/schema.sql` | 建立資料表和權限 |
| `supabase/functions/ask/index.ts` | 呼叫 Gemini 的 Edge Function |

沒填 `config.js` 也能打開，網站會用「離線模式（關鍵字搜尋）」，方便先看畫面。

---

## 部署步驟（約 20 分鐘）

### 1. 拿 Gemini API 金鑰
到 Google AI Studio（aistudio.google.com）→ **Get API key** → 建立金鑰，先複製起來。

### 2. 建 Supabase 專案和資料表
1. supabase.com 建新專案（可以沿用 Chapter 3 的帳號）
2. 左側 **SQL Editor** → New query → 貼上 `supabase/schema.sql` 全部內容 → **Run**

### 3. 建立管理員帳號
1. **Authentication → Users → Add user → Create new user**，輸入組長的 email 和密碼（勾選 Auto Confirm）
2. **Authentication → Sign In / Providers**，把 **Allow new users to sign up** 關掉，避免陌生人自己註冊成管理員

### 4. 部署 AI 中繼（Edge Function）
**用網頁後台（不用裝任何東西）：**
1. 左側 **Edge Functions → Deploy a new function → Via Editor**
2. 名稱填 `ask`，把 `supabase/functions/ask/index.ts` 全部貼上 → **Deploy**
3. 進入 `ask` 的 **Details / Settings**，把 **Verify JWT（Enforce JWT verification）** 關掉
4. **Edge Functions → Secrets**，新增：
   - `GEMINI_API_KEY` ＝ 步驟 1 的金鑰
   - `ALLOWED_ORIGIN` ＝ 你的網站網址，例如 `https://411332019els.github.io`（只寫到 .io，不要加後面的路徑）
   - （選填）`GEMINI_MODEL` ＝ 想換的模型，預設 `gemini-3.8-flash`

**或用指令（已安裝 Supabase CLI）：**
```bash
supabase link --project-ref 你的專案ID
supabase secrets set GEMINI_API_KEY=你的金鑰 ALLOWED_ORIGIN=https://你的帳號.github.io
supabase functions deploy ask --no-verify-jwt
```

### 5. 填 config.js
**Project Settings → API Keys**，複製 **Project URL** 和 **Publishable key**（舊專案叫 anon public key），貼進 `config.js`。

> publishable／anon key 本來就是給瀏覽器用的，可以公開；資料安全靠 schema.sql 設定的權限保護。**Gemini 金鑰千萬不要放進 config.js 或任何網頁檔。**

### 6. 放上 GitHub Pages
1. GitHub 建新 repo，例如 `ndhu-qiaopal`（已經建好 `ndhu-huabuddy` 的話不用改），把整個資料夾的檔案上傳（`supabase` 資料夾也可以一起放）
2. repo → **Settings → Pages** → Source 選 **Deploy from a branch**，Branch 選 `main`、`/ (root)` → Save
3. 約 1 分鐘後網址是 `https://你的帳號.github.io/你的repo名稱/`

### 7. 測試
- 打開網站，左上角是綠點加「AI 已連線」→ 問「畢業要幾學分？我是馬來西亞中五生」
- 問一個知識庫沒有的問題 → 應該顯示「你的問題已記錄」
- 打開 `admin.html` 登入 → 待補知識缺口會出現剛才的問題 → 按「補充知識」→ 儲存 → 回學生端再問一次

## 常見問題
- **一直顯示「AI 連線失敗，改用關鍵字搜尋」**：到 Edge Functions → ask → **Logs** 看錯誤。常見原因是 GEMINI_API_KEY 沒設、Verify JWT 沒關、ALLOWED_ORIGIN 跟網址不一樣。
- **後台登入後讀不到紀錄**：確認 schema.sql 有整份執行成功。
- **要改內建知識**：直接改 `kb.js`；或在後台編輯，後台的修改會蓋過內建內容。

## 限制
- 回答只根據知識庫，日期與費用以學校最新公告為準
- 提問會匿名記錄（只記問題文字、身分選項、分類），只有管理員看得到
- 下一步：串接 LINE 官方帳號、匯入各系課規
