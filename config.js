// ============================================================
// ⚠️  CONFIG — API KEY
// ------------------------------------------------------------
// This key is loaded directly in the browser, which means it is
// visible to anyone who opens dev tools / view-source on this
// page. That's fine while you're testing locally on your own
// machine, but do NOT deploy this file as-is to a public site —
// anyone who finds it can spend your Groq quota.
//
// Before going live, move the fetch() call in chatbot.js behind
// a tiny backend/serverless proxy that holds the key server-side,
// and delete the key from here.
// ============================================================

const CONFIG = {
  GROQ_API_KEY: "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",
  GROQ_MODEL: "llama-3.3-70b-versatile",
  GROQ_ENDPOINT: "https://api.groq.com/openai/v1/chat/completions",
};
