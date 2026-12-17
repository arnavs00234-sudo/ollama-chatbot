import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const question = input.trim();

    const updatedMessages = [
      ...messages,
      { role: "user", content: question }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5001/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            messages: updatedMessages
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: data.reply
        }
      ]);

    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: error.message
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      maxWidth: "750px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h1>My AI Chatbot</h1>
      <p>Powered by Ollama + Qwen3</p>

      <div style={{
        minHeight: "400px",
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "15px"
      }}>
        {messages.map((msg, index) => (
          <div key={index}>
            <b>
              {msg.role === "user" ? "You" : "AI"}:
            </b>
            <p>{msg.content}</p>
          </div>
        ))}

        {loading && <p>AI is thinking...</p>}
      </div>

      <input
        style={{ padding: "12px", width: "75%" }}
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter") sendMessage();
        }}
        placeholder="Ask anything..."
      />

      <button
        style={{ padding: "12px" }}
        onClick={sendMessage}
        disabled={loading}
      >
        Send
      </button>
    </div>
  );
}
