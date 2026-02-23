import "./App.css";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function App() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  const API =
    "https://nucp3mwg61.execute-api.ap-south-1.amazonaws.com/prod/chat";
  const HISTORY_API =
"https://nucp3mwg61.execute-api.ap-south-1.amazonaws.com/prod/history";  

  /* ===== AUTO SCROLL ===== */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  /* ===== TYPEWRITER EFFECT ===== */
  const typeMessage = (text) => {
    let index = 0;

    const interval = setInterval(() => {
      index++;

      setChat(prev => {
        const updated = [...prev];
        updated[updated.length - 1].text =
          text.slice(0, index);
        return [...updated];
      });

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 15); // typing speed
  };
  useEffect(() => {
  loadHistory();
}, []);

const loadHistory = async () => {
  try {
    const res = await axios.get(HISTORY_API);
    setChat(res.data);
  } catch (err) {
    console.error("History load failed", err);
  }
};

  /* ===== SEND MESSAGE ===== */
  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", text: message };
    setChat(prev => [...prev, userMsg]);

    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(API, { message });

      const data =
        typeof res.data.body === "string"
          ? JSON.parse(res.data.body)
          : res.data;

      // add empty AI message first
      setChat(prev => [...prev, { role: "ai", text: "" }]);

      setLoading(false);

      // animate typing
      typeMessage(data.reply);

    } catch (err) {
      console.error(err);

      setChat(prev => [
        ...prev,
        {
          role: "ai",
          text: "⚠️ Unable to connect to agriculture advisor."
        }
      ]);

      setLoading(false);
    }
  };

  /* ===== ENTER KEY ===== */
  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="app">

      <div className="header">
        🌾 Smart Agriculture Advisor
      </div>

      <div className="chat-container">

        {chat.map((msg, i) => (
          <div
            key={i}
            className={`message ${
              msg.role === "user" ? "user" : "ai"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="message ai typing">
            AI is thinking...
          </div>
        )}

        <div ref={chatEndRef}></div>
      </div>

      <div className="input-area">
        <input
          value={message}
          placeholder="Ask farming question..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={sendMessage}>Send</button>
      </div>

    </div>
  );
}