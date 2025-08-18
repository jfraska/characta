"use client";

import { useState } from "react";
import Header from "@/components/home/header";
import { HeroSection } from "@/components/home/hero-section";
import { HomePageBackground } from "@/components/gradients/home-page-background";
// import { Pricing } from '@/components/home/pricing/pricing';
import { Footer } from "@/components/home/footer";

export function HomePage() {
  return (
    <div>
      <HomePageBackground />
      <Header user={null} />
      <HeroSection />
      {/* <Pricing country={country} /> */}
      <Footer />
    </div>
  );
}
