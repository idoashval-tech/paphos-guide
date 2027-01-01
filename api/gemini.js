// מתווך: מפתח Gemini נשמר בשרת של Vercel ולא מגיע לדפדפן
const ALLOWED = ["gemini-3.8-flash:generateContent", "gemini-3.5-flash-lite:generateContent"];

module.exports = async (req, res) => {
  const origin = req.headers.origin || "";
  if (req.method !== "POST" || origin !== `https://${req.headers.host}`) return res.status(405).json({ error: "not allowed" });
  if (!ALLOWED.includes(req.query.m)) return res.status(400).json({ error: "bad model" });
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: "missing GEMINI_API_KEY" });

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${req.query.m}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify(req.body)
  });
  res.status(response.status).setHeader("Content-Type", "application/json").send(await response.text());
};
