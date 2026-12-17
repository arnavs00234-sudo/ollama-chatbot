const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages are required"
      });
    }

    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "qwen3:4b",
          messages,
          stream: false
        })
      }
    );

    if (!response.ok) {
      throw new Error("Ollama API error");
    }

    const data = await response.json();

    res.json({
      reply: data.message.content
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Could not generate AI response"
    });
  }
});

app.listen(5001, () => {
  console.log("Backend running at http://localhost:5001");
});