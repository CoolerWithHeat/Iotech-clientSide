"use client";

import { MiniFooter } from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SearchResults from "@/components/SearchResult";

export default function SearchPage() {
  return (
    <main className="min-h-screen min-w-[280px] bg-[#FDFCFB]">
      <Header />
      <HeroSection minimal />
      <SearchResults />
      <MiniFooter />
    </main>
  );
}
