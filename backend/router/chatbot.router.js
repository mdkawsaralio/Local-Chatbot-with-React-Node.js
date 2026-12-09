import express from "express";

const router = express.Router();

router.post("/chat", async (req, res) => {
    const { message, history } = req.body;

    try {
        const response = await fetch("http://localhost:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "qwen2.5:0.5b",
                messages: [
                    {
                        role: "system",
                        content: "You are a professional technical assistant. Provide clear, structured, and detailed answers.",
                    },
                    ...(history || []),
                    {
                        role: "user",
                        content: message,
                    },
                ],
                stream: false,
            }),
        });

        if (!response.ok) {
            throw new Error("Ollama request failed");
        }

        const data = await response.json();

        res.json({
            answer: data.message.content,
        });

    } catch (error) {
        res.status(500).json({
            error: "Failed to connect to Ollama",
        });
    }
});

export default router;