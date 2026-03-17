"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/marketplace/Navbar";
import ListingCard from "@/components/marketplace/ListingCard";
import { useCart } from "@/lib/CartContext";
import { useAuth } from "@/lib/AuthContext";
import type { Listing } from "@/lib/mockData";

const typeBadge: Record<string, { bg: string; color: string; border: string }> = {
  sell: { bg: "#FFF0EA", color: "#E8521A", border: "rgba(232,82,26,0.2)" },
  resale: { bg: "#F5F0FF", color: "#8B5CF6", border: "rgba(139,92,246,0.2)" },
  rent: { bg: "rgba(59,130,246,0.1)", color: "#3B82F6", border: "rgba(59,130,246,0.2)" },
  free: { bg: "rgba(34,197,94,0.1)", color: "#22C55E", border: "rgba(34,197,94,0.2)" },
};

const condColors: Record<string, { bg: string; color: string }> = {
  New: { bg: "rgba(34,197,94,0.1)", color: "#22C55E" },
  Good: { bg: "rgba(59,130,246,0.1)", color: "#3B82F6" },
  Fair: { bg: "rgba(245,158,11,0.1)", color: "#F59E0B" },
  Damaged: { bg: "rgba(239,68,68,0.1)", color: "#EF4444" },
};

interface ListingDetailClientProps {
  listing: Listing;
  relatedListings: Listing[];
}

export default function ListingDetailClient({ listing, relatedListings }: ListingDetailClientProps) {
  const router = useRouter();
  const { addToCart, cartItems } = useCart();
  const { requireAuth } = useAuth();
  
  const inCart = cartItems.some((item) => item.id === listing.id);

  const tb = typeBadge[listing.type] || typeBadge.sell;
  const cb = condColors[listing.condition] || condColors.Good;

  return (
    <main style={{ minHeight: "100vh", background: "#FDF8F5" }}>
      <Navbar />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 20px 64px" }} className="detail-container">
        {/* Breadcrumb */}
        <nav style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#6B7280", marginBottom: 24, fontFamily: "'DM Sans', sans-serif" }}>
          <Link href="/" style={{ color: "#6B7280", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <Link href={`/search?category=${listing.category}`} style={{ color: "#6B7280", textDecoration: "none" }}>{listing.category}</Link>
          <span>›</span>
          <span style={{ color: "#1A0A00", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{listing.title}</span>
        </nav>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="detail-grid">
          {/* Left — Image */}
          <div>
            <div style={{ width: "100%", aspectRatio: "4 / 3", background: "#FFF0EA", borderRadius: 14, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img
                src={listing.image}
                alt={listing.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            {/* Thumbnails */}
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 72, height: 54, borderRadius: 8, background: "#FFF0EA", border: i === 0 ? "2px solid #E8521A" : "1px solid #F0DDD4", overflow: "hidden" }}>
                  <img src={listing.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: i === 0 ? 1 : 0.6 }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right — Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Badges */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
              <span style={{ padding: "3px 10px", borderRadius: 50, fontSize: 12, fontWeight: 500, background: tb.bg, color: tb.color, border: `1px solid ${tb.border}`, fontFamily: "'DM Sans', sans-serif" }}>
                {listing.type.charAt(0).toUpperCase() + listing.type.slice(1)}
              </span>
              <span style={{ padding: "3px 10px", borderRadius: 50, fontSize: 12, fontWeight: 500, background: cb.bg, color: cb.color, fontFamily: "'DM Sans', sans-serif" }}>
                {listing.condition}
              </span>
            </div>

            {/* Title */}
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, color: "#1A0A00", margin: 0, lineHeight: 1.2 }}>{listing.title}</h1>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              {listing.type === "free" ? (
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#22C55E", fontSize: 28 }}>FREE</span>
              ) : (
                <>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#E8521A", fontSize: 28 }}>₹{listing.price.toLocaleString("en-IN")}</span>
                  {listing.type === "rent" && <span style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif" }}>/day</span>}
                </>
              )}
            </div>

            {/* Key details */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 16, background: "#fff", borderRadius: 12, border: "1px solid #F0DDD4" }}>
              {[
                { label: "Category", value: listing.category },
                { label: "Condition", value: listing.condition },
                { label: "Posted", value: listing.createdAt },
              ].map((d) => (
                <div key={d.label}>
                  <p style={{ fontSize: 11, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: "0 0 2px 0" }}>{d.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "#1A0A00", fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{d.value}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <button onClick={() => requireAuth(() => { addToCart(listing); router.push("/cart"); })} style={{ flex: "1 1 calc(50% - 5px)", padding: "11px 24px", background: "#E8521A", color: "#fff", borderRadius: 50, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer", transition: "transform 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")} onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
                Buy Now
              </button>
              <button disabled={inCart} onClick={() => requireAuth(() => addToCart(listing))} style={{ flex: "1 1 calc(50% - 5px)", padding: "11px 24px", background: inCart ? "#F3F4F6" : "#1A0A00", color: inCart ? "#1A0A00" : "#fff", borderRadius: 50, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, border: inCart ? "1px solid #E5E7EB" : "none", cursor: inCart ? "default" : "pointer", transition: "transform 0.2s" }} onMouseEnter={(e) => !inCart && (e.currentTarget.style.transform = "translateY(-2px)")} onMouseLeave={(e) => !inCart && (e.currentTarget.style.transform = "translateY(0)")}>
                {inCart ? "Added to Cart ✓" : "Add to Cart"}
              </button>
              <button onClick={() => requireAuth(() => router.push("/chat/t1"))} style={{ flex: "1 1 100%", padding: "11px 24px", border: "2px solid #F0DDD4", color: "#1A0A00", borderRadius: 50, fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 14, background: "transparent", cursor: "pointer", transition: "border-color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#E8521A")} onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#F0DDD4")}>
                Message Seller
              </button>
            </div>

            {/* Seller */}
            <div>
              <p style={{ fontSize: 11, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", margin: "0 0 8px 0" }}>Seller</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, background: "#fff", borderRadius: 12, border: "1px solid #F0DDD4", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#FFF0EA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#E8521A" }}>
                  {listing.seller.alias.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 14, color: "#1A0A00", margin: 0 }}>{listing.seller.alias}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
                    <span style={{ padding: "2px 8px", background: "#FFF0EA", borderRadius: 50, fontSize: 11, fontWeight: 500, color: "#E8521A", fontFamily: "'DM Sans', sans-serif" }}>⭐ {listing.seller.repScore.toFixed(1)}</span>
                    <span style={{ fontSize: 11, color: "#6B7280", fontFamily: "'DM Sans', sans-serif" }}>{listing.seller.dealCount} deals</span>
                  </div>
                </div>
                <span style={{ fontSize: 16, color: "#6B7280" }}>›</span>
              </div>
            </div>

            {/* Description */}
            <div style={{ padding: 16, background: "#fff", borderRadius: 12, border: "1px solid #F0DDD4" }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 14, color: "#1A0A00", margin: "0 0 8px 0" }}>Description</h3>
              <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{listing.description}</p>
            </div>
          </div>
        </div>

        {/* Related Listings */}
        {relatedListings.length > 0 && (
          <section style={{ marginTop: 56 }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
              <div>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#1A0A00", margin: 0 }}>Related Listings</h2>
                <p style={{ fontSize: 13, color: "#6B7280", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>More in {listing.category}</p>
              </div>
              <Link href={`/search?category=${listing.category}`} style={{ fontSize: 13, color: "#E8521A", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textDecoration: "none" }}>See all →</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 14 }} className="related-grid">
              {relatedListings.slice(0, 4).map((l) => (<ListingCard key={l.id} listing={l} />))}
            </div>
          </section>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .detail-container { padding-top: 20px !important; }
          .detail-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .related-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 480px) {
          .related-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
