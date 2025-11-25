import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const ollamaRes = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2.5-coder:7b",
        messages: [{ role: "user", content: req.body.message }],
        stream: false,
      }),
    });

    const text = await ollamaRes.text();

    console.log("📩 Ollama raw response:", text);

    const data = JSON.parse(text);
    res.json(data);
  } catch (err) {
    console.error("🔥 Error:", err);
    res.status(500).json({ error: "Failed to communicate with Ollama" });
  }
});

app.listen(3001, () =>
  console.log("✅ Backend running on http://localhost:3001")
);
