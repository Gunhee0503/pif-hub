// 일일리포트 학생관리 — AI 초안 (수업 내용 요약·조교 피드백·교재 기반 수업 내용·오답 분석). 통합앱 일일리포트 계정(원장·선생님·조교)만 사용
import { createClient } from "npm:@supabase/supabase-js@2";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "content-type": "application/json" } });
async function claude(key: string, payload: any): Promise<Response> {
  const go = (p: any) => fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify(p),
  });
  let r = await go(payload);
  if (r.status === 400 && payload.thinking) { const p2 = { ...payload, max_tokens: Math.max(payload.max_tokens, 4000) }; delete p2.thinking; r = await go(p2); }
  return r;
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "METHOD" }, 405);
  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "NO_KEY" }, 503);
  const auth = req.headers.get("Authorization") || "";
  const userClient = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: ok, error } = await userClient.rpc("is_report_user");
  if (error || ok !== true) return json({ error: "NOT_REPORT_USER" }, 403);
  let body: any; try { body = await req.json(); } catch { return json({ error: "BAD_JSON" }, 400); }
  // big: 교재 원문을 읽는 AI 작성(수업 내용·오답 분석) — 원문이 길어 한도를 늘림
  const big = body.big === true;
  const prompt = String(body.prompt || "").slice(0, big ? 60000 : 12000).trim();
  if (!prompt) return json({ error: "EMPTY" }, 400);
  const model = Deno.env.get("RP_AI_MODEL") || Deno.env.get("VT_AI_MODEL") || "claude-sonnet-5-5";
  const r = await claude(key, { model, max_tokens: big ? 1600 : 1200, thinking: { type: "between_tools" }, messages: [{ role: "user", content: prompt }] });
  if (!r.ok) { console.error("anthropic", r.status, (await r.text()).slice(0, 300)); return json({ error: "AI_FAILED" }, 502); }
  const j = await r.json();
  const text = (j.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("").trim();
  return json({ text });
});
