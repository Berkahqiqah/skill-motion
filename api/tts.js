// Vercel Serverless Function: key developer disimpan di Environment Variable GEMINI_KEY (tidak pernah dikirim ke browser).
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: { message: "Method tidak diizinkan" } });
  const model = String(req.query.model || "gemini-2.5-flash-preview-tts");
  if (!/^gemini-[\w.-]+$/.test(model)) return res.status(400).json({ error: { message: "Model tidak valid" } });
  const key = process.env.GEMINI_KEY;
  if (!key) return res.status(500).json({ error: { message: "GEMINI_KEY belum diatur di Vercel" } });
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(req.body),
    });
    res.status(r.status).setHeader("Content-Type", "application/json").send(await r.text());
  } catch (e) {
    res.status(502).json({ error: { message: "Gagal menghubungi Google AI Studio" } });
  }
}
