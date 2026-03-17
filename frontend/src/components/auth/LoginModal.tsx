"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/lib/DemoContext";

interface LoginModalProps {
  onClose: () => void;
}

export default function LoginModal({ onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const { enterDemoMode } = useDemo();
  const router = useRouter();

  const handleDemoLogin = (role: "customer" | "admin") => {
    enterDemoMode(role);
    onClose();
    if (role === "admin") {
      router.push("/admin");
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      {/* Backdrop */}
      <div 
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 440,
          background: "#fff",
          borderRadius: 24,
          boxShadow: "0 24px 48px rgba(0,0,0,0.15)",
          padding: "40px 32px",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
        className="hide-scrollbar"
      >
        <button 
          onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "#6B7280" }}
        >
          ×
        </button>

        <div style={{ width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 32 }}>
            <span
              style={{
                width: 36,
                height: 36,
                background: "#E8521A",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 16,
                fontWeight: 800,
                fontFamily: "'Syne', sans-serif",
              }}
            >
              M
            </span>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 22, color: "#1A0A00" }}>
              MUJMart
            </span>
          </div>

          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#1A0A00", margin: "0 0 4px 0", textAlign: "center" }}>
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>
          <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: "0 0 24px 0", textAlign: "center", lineHeight: 1.4 }}>
            Sign in to continue. Protected action requires an account.
          </p>

          {/* Form Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
            {!isLogin && (
              <>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      border: "1px solid #F0DDD4",
                      borderRadius: 10,
                      fontSize: 13,
                      fontFamily: "'DM Sans', sans-serif",
                      outline: "none",
                      color: "#1A0A00",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#E8521A")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#F0DDD4")}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 99999 99999"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      border: "1px solid #F0DDD4",
                      borderRadius: 10,
                      fontSize: 13,
                      fontFamily: "'DM Sans', sans-serif",
                      outline: "none",
                      color: "#1A0A00",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#E8521A")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#F0DDD4")}
                  />
                </div>
              </>
            )}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: "1px solid #F0DDD4",
                  borderRadius: 10,
                  fontSize: 13,
                  fontFamily: "'DM Sans', sans-serif",
                  outline: "none",
                  color: "#1A0A00",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#E8521A")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#F0DDD4")}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: "1px solid #F0DDD4",
                  borderRadius: 10,
                  fontSize: 13,
                  fontFamily: "'DM Sans', sans-serif",
                  outline: "none",
                  color: "#1A0A00",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#E8521A")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#F0DDD4")}
              />
            </div>
          </div>

          <button
            style={{
              width: "100%",
              padding: "11px",
              background: "#E8521A",
              color: "#fff",
              borderRadius: 10,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              border: "none",
              cursor: "pointer",
            }}
          >
            {isLogin ? "Sign In" : "Sign Up"}
          </button>

          <p style={{ textAlign: "center", fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: "14px 0 24px 0" }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              style={{ color: "#E8521A", fontWeight: 600, border: "none", background: "none", cursor: "pointer", padding: 0, fontFamily: "'DM Sans', sans-serif" }}
            >
              {isLogin ? "Create Account" : "Sign In"}
            </button>
          </p>

          {/* Demo Mode */}
          <div style={{ borderTop: "1px solid #F0DDD4", paddingTop: 20 }}>
            <p style={{ fontSize: 12, color: "#6B7280", textAlign: "center", fontFamily: "'DM Sans', sans-serif", margin: "0 0 12px 0" }}>
              🧪 Try the demo without signing in
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => handleDemoLogin("customer")}
                style={{
                  flex: 1,
                  padding: "9px",
                  background: "rgba(34,197,94,0.08)",
                  color: "#22C55E",
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif",
                  cursor: "pointer",
                }}
              >
                Demo as Customer
              </button>
              <button
                onClick={() => handleDemoLogin("admin")}
                style={{
                  flex: 1,
                  padding: "9px",
                  background: "rgba(139,92,246,0.08)",
                  color: "#8B5CF6",
                  border: "1px solid rgba(139,92,246,0.3)",
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: "'DM Sans', sans-serif",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                Demo as Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
