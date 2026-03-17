import React from "react";
import Link from "next/link";
import { mockListings } from "@/lib/mockData";
import ListingDetailClient from "./ListingDetailClient";

export function generateStaticParams() {
  return mockListings.map((listing) => ({
    id: listing.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = mockListings.find((l) => l.id === id);
  if (!listing)
    return { title: "Listing Not Found | MUJMart" };
  return {
    title: `${listing.title} — ₹${listing.price.toLocaleString("en-IN")}`,
    description: listing.description,
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = mockListings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-[family-name:var(--font-syne)] font-bold text-2xl text-text-dark mb-2">
            Listing Not Found
          </h1>
          <p className="text-gray-custom mb-4 font-[family-name:var(--font-dm)]">
            This listing may have been removed or doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="px-6 py-2.5 bg-orange text-white rounded-full font-[family-name:var(--font-syne)] font-semibold text-sm hover:bg-orange-light transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const relatedListings = mockListings.filter(
    (l) => l.category === listing.category && l.id !== listing.id
  );

  return <ListingDetailClient listing={listing} relatedListings={relatedListings} />;
}
