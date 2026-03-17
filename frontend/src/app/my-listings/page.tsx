"use client";

import React, { useState } from "react";
import Navbar from "@/components/marketplace/Navbar";
import ListingCard from "@/components/marketplace/ListingCard";
import { mockListings } from "@/lib/mockData";

type Tab = "active" | "sold" | "expired";

export default function MyListingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("active");

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "active", label: "Active", count: mockListings.length },
    { key: "sold", label: "Sold", count: 3 },
    { key: "expired", label: "Expired", count: 1 },
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#FDF8F5" }}>
      <Navbar />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 40px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: "#1A0A00", margin: 0 }}>
            My Listings
          </h1>
          <a
            href="/post"
            style={{
              padding: "9px 20px",
              background: "#E8521A",
              color: "#fff",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "'Syne', sans-serif",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            + New Listing
          </a>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "#F3F4F6", borderRadius: 12, padding: 4, width: "fit-content" }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "8px 20px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                background: activeTab === tab.key ? "#fff" : "transparent",
                color: activeTab === tab.key ? "#1A0A00" : "#6B7280",
                boxShadow: activeTab === tab.key ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
              }}
            >
              {tab.label}
              <span style={{ marginLeft: 6, fontSize: 11, color: activeTab === tab.key ? "#E8521A" : "#6B7280" }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "active" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 14 }} className="listing-grid">
            {mockListings.map((listing, i) => (
              <div key={listing.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <ListingCard listing={listing} />
              </div>
            ))}
          </div>
        )}

        {activeTab === "sold" && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <span style={{ fontSize: 32 }}>📦</span>
            </div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#1A0A00", marginBottom: 8 }}>No sold listings yet</h3>
            <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif" }}>When you complete a deal, it will appear here.</p>
          </div>
        )}

        {activeTab === "expired" && (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <span style={{ fontSize: 32 }}>⏰</span>
            </div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#1A0A00", marginBottom: 8 }}>No expired listings</h3>
            <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginBottom: 16 }}>Expired listings will show up here. You can re-list them anytime.</p>
            <a href="/post" style={{ padding: "9px 20px", background: "#E8521A", color: "#fff", borderRadius: 50, fontSize: 13, fontWeight: 700, fontFamily: "'Syne', sans-serif", textDecoration: "none" }}>Post a Listing</a>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .listing-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>
    </main>
  );
}
