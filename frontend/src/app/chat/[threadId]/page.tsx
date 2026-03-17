"use client";

import React, { useState } from "react";
import Navbar from "@/components/marketplace/Navbar";

interface Thread {
  id: string;
  alias: string;
  listing: string;
  lastMessage: string;
  time: string;
  unread: boolean;
}

interface Message {
  id: string;
  content: string;
  sender: "sent" | "recv";
  time: string;
}

const mockThreads: Thread[] = [
  { id: "t1", alias: "TechGuru42", listing: "Sony WH-1000XM4", lastMessage: "Is this still available?", time: "2m ago", unread: true },
  { id: "t2", alias: "BookWorm99", listing: "Engineering Maths Book", lastMessage: "Can I get it for ₹300?", time: "15m ago", unread: false },
  { id: "t3", alias: "CycleRider", listing: "Firefox Cycle", lastMessage: "Deal done! Thanks 🎉", time: "1h ago", unread: false },
  { id: "t4", alias: "FurnitureKing", listing: "Study Desk Rental", lastMessage: "I'll rent for 3 days", time: "3h ago", unread: true },
];

const mockMessages: Message[] = [
  { id: "m1", content: "Hey! Is the Sony WH-1000XM4 still available?", sender: "recv", time: "2:30 PM" },
  { id: "m2", content: "Yes! It's in great condition. Want to see it?", sender: "sent", time: "2:32 PM" },
  { id: "m3", content: "That would be great! I'm in Block 5. Can we meet at the cafeteria?", sender: "recv", time: "2:33 PM" },
  { id: "m4", content: "Sure! I can come by around 5 PM today", sender: "sent", time: "2:35 PM" },
  { id: "m5", content: "Would you do ₹11,000?", sender: "recv", time: "2:36 PM" },
];

export default function ChatPage() {
  const [activeThread, setActiveThread] = useState(mockThreads[0]);
  const [message, setMessage] = useState("");
  const [showDeal, setShowDeal] = useState(true);

  return (
    <main style={{ minHeight: "100vh", background: "#FDF8F5" }}>
      <Navbar />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 40px 16px" }}>
        <div style={{ height: "calc(100vh - 6rem)", display: "flex", background: "#fff", borderRadius: 14, border: "1px solid #F0DDD4", overflow: "hidden" }}>
          {/* Left sidebar — Thread list */}
          <div style={{ width: 320, borderRight: "1px solid #F0DDD4", display: "flex", flexDirection: "column", flexShrink: 0 }} className="chat-sidebar">
            <div style={{ padding: 16, borderBottom: "1px solid #F0DDD4" }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#1A0A00", margin: 0 }}>Messages</h2>
              <p style={{ fontSize: 12, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>
                {mockThreads.filter((t) => t.unread).length} unread
              </p>
            </div>

            <div style={{ flex: 1, overflowY: "auto" }}>
              {mockThreads.map((thread) => (
                <button
                  key={thread.id}
                  onClick={() => setActiveThread(thread)}
                  style={{
                    width: "100%",
                    padding: 14,
                    textAlign: "left",
                    borderBottom: "1px solid rgba(240,221,212,0.5)",
                    background: activeThread.id === thread.id ? "#FFF0EA" : "transparent",
                    borderLeft: activeThread.id === thread.id ? "3px solid #E8521A" : "3px solid transparent",
                    cursor: "pointer",
                    border: "none",
                    borderBottomStyle: "solid" as const,
                    borderBottomWidth: 1,
                    borderBottomColor: "rgba(240,221,212,0.5)",
                    transition: "background 0.15s",
                    display: "block",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: "#E8521A", flexShrink: 0 }}>
                      {thread.alias.charAt(0)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 13, color: "#1A0A00", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{thread.alias}</span>
                        <span style={{ fontSize: 10, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", flexShrink: 0, marginLeft: 8 }}>{thread.time}</span>
                      </div>
                      <p style={{ fontSize: 12, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: "2px 0 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{thread.listing}</p>
                      <p style={{ fontSize: 12, color: "rgba(107,114,128,0.7)", fontFamily: "'DM Sans', sans-serif", margin: "2px 0 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{thread.lastMessage}</p>
                    </div>
                    {thread.unread && <span style={{ width: 8, height: 8, background: "#E8521A", borderRadius: "50%", flexShrink: 0, marginTop: 4 }} />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right — Active chat */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Chat header */}
            <div style={{ padding: 14, borderBottom: "1px solid #F0DDD4", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: "#E8521A" }}>
                  {activeThread.alias.charAt(0)}
                </div>
                <div>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 14, color: "#1A0A00", margin: 0 }}>{activeThread.alias}</p>
                  <p style={{ fontSize: 12, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{activeThread.listing}</p>
                </div>
              </div>
              <span style={{ padding: "3px 10px", background: "#FFF0EA", color: "#E8521A", fontSize: 11, borderRadius: 50, fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>🛡️ Identity hidden</span>
            </div>

            {/* Deal banner */}
            {showDeal && (
              <div style={{ margin: "12px 14px 0", padding: 12, background: "rgba(34,197,94,0.05)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "#22C55E", fontFamily: "'DM Sans', sans-serif", margin: 0 }}>Seller proposed ₹11,000</p>
                  <p style={{ fontSize: 11, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: "2px 0 0 0" }}>Phone number blocked by platform</p>
                </div>
                <button onClick={() => setShowDeal(false)} style={{ padding: "5px 14px", background: "#22C55E", color: "#fff", fontSize: 12, borderRadius: 50, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                  ✓ Accept Deal
                </button>
              </div>
            )}

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
              {mockMessages.map((msg) => (
                <div key={msg.id} style={{ display: "flex", justifyContent: msg.sender === "sent" ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "70%",
                    padding: "10px 14px",
                    borderRadius: msg.sender === "sent" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    fontSize: 13,
                    fontFamily: "'DM Sans', sans-serif",
                    background: msg.sender === "sent" ? "#E8521A" : "#F3F4F6",
                    color: msg.sender === "sent" ? "#fff" : "#1A0A00",
                  }}>
                    <p style={{ margin: 0 }}>{msg.content}</p>
                    <p style={{ fontSize: 10, margin: "4px 0 0 0", color: msg.sender === "sent" ? "rgba(255,255,255,0.6)" : "#6B7280" }}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input bar */}
            <div style={{ padding: 14, borderTop: "1px solid #F0DDD4" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  style={{
                    flex: 1,
                    padding: "10px 16px",
                    border: "1px solid #F0DDD4",
                    borderRadius: 50,
                    fontSize: 13,
                    fontFamily: "'DM Sans', sans-serif",
                    outline: "none",
                    transition: "border-color 0.2s",
                    color: "#1A0A00",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#E8521A")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#F0DDD4")}
                />
                <button style={{ width: 40, height: 40, background: "#E8521A", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer", flexShrink: 0, transition: "all 0.2s" }}>
                  <svg style={{ width: 18, height: 18 }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .chat-sidebar { display: none !important; }
        }
      `}</style>
    </main>
  );
}
