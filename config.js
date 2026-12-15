/* ========= 只需要改這個檔 =========
   1. 到 Supabase 專案 → Project Settings → API Keys
   2. 把 Project URL 和 Publishable key（舊版叫 anon public key）貼到下面
   publishable / anon key 本來就是給瀏覽器用的，可以公開；
   Gemini 金鑰不要放這裡，它放在 Supabase 的 Edge Function Secrets。
   兩個都留空 → 網站會用「離線模式（關鍵字搜尋）」，方便先試畫面。 */
const CONFIG = {
  SUPABASE_URL: "https://ujglronwbhipdpgzdgpg.supabase.co",         // 例如 https://abcdefgh.supabase.co
  SUPABASE_KEY: "sb_publishable_Ui7ttPP__y0s3nMek5kVOA_bkmjvbP1",          // 例如 sb_publishable_xxx 或 eyJhbGciOi...
  FUNCTION_NAME: "ask"       // Edge Function 名稱，照 README 部署就不用改
};
