"use client";

import React from "react";
import Navbar from "@/components/marketplace/Navbar";
import ListingCard from "@/components/marketplace/ListingCard";
import { mockListings } from "@/lib/mockData";

export default function ProfilePage() {
  const profile = {
    alias: "TechGuru42",
    joined: "January 2025",
    repScore: 4.8,
    dealCount: 12,
    responseRate: 95,
  };

  const activeListings = mockListings.slice(0, 4);

  const reviews = [
    { alias: "BookWorm99", rating: 5, text: "Super smooth deal! Item exactly as described.", time: "2 weeks ago" },
    { alias: "CycleRider", rating: 4, text: "Good seller, met on time at cafeteria.", time: "1 month ago" },
    { alias: "GiveawayGuru", rating: 5, text: "Really helpful and honest about item condition.", time: "2 months ago" },
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#FDF8F5" }}>
      <Navbar />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "80px 24px 64px" }}>
        {/* Profile Header */}
        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #F0DDD4", padding: 28, marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            {/* Avatar */}
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#E8521A", flexShrink: 0 }}>
              {profile.alias.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#1A0A00", margin: 0 }}>{profile.alias}</h1>
                <span style={{ padding: "3px 10px", background: "#FFF0EA", borderRadius: 50, fontSize: 12, fontWeight: 500, color: "#E8521A", fontFamily: "'DM Sans', sans-serif", display: "inline-flex", alignItems: "center", gap: 4 }}>
                  ⭐ {profile.repScore.toFixed(1)}
                </span>
              </div>
              <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
                Joined {profile.joined}
              </p>
            </div>
            <button style={{ padding: "9px 20px", background: "#E8521A", color: "#fff", borderRadius: 50, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, border: "none", cursor: "pointer", transition: "all 0.2s", flexShrink: 0 }}>
              Message
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 24, paddingTop: 24, borderTop: "1px solid #F0DDD4" }}>
            {[
              { label: "Deals", value: profile.dealCount },
              { label: "Rep Score", value: profile.repScore.toFixed(1) },
              { label: "Response Rate", value: `${profile.responseRate}%` },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#1A0A00", margin: 0 }}>{stat.value}</p>
                <p style={{ fontSize: 12, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Active Listings */}
        <section style={{ marginBottom: 40 }}>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#1A0A00", margin: 0 }}>Active Listings</h2>
            <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>{activeListings.length} items for sale</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 14 }} className="profile-listing-grid">
            {activeListings.map((l) => (<ListingCard key={l.id} listing={l} />))}
          </div>
        </section>

        {/* Reviews */}
        <section>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#1A0A00", margin: 0 }}>Reviews</h2>
            <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>{reviews.length} reviews from buyers</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {reviews.map((review, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, border: "1px solid #F0DDD4", padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, color: "#E8521A" }}>
                      {review.alias.charAt(0)}
                    </div>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 14, color: "#1A0A00" }}>{review.alias}</span>
                  </div>
                  <span style={{ fontSize: 11, color: "#6B7280", fontFamily: "'DM Sans', sans-serif" }}>{review.time}</span>
                </div>
                <div style={{ display: "flex", gap: 2, marginBottom: 8 }}>
                  {Array.from({ length: 5 }, (_, j) => (
                    <span key={j} style={{ fontSize: 14, color: j < review.rating ? "#E8521A" : "#F3F4F6" }}>★</span>
                  ))}
                </div>
                <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{review.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .profile-listing-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>
    </main>
  );
}
