"use client";

import { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import TreatmentsSection from "./TreatmentsSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import PackagesSection from "./PackagesSection";
import PromotionalBanner from "./PromotionalBanner";
import GallerySection from "./GallerySection";
import TestimonialsSection from "./TestimonialsSection";
import BookingSection from "./BookingSection";
import LocationContactSection from "./LocationContactSection";
import Footer from "./Footer";

export default function SpaHomeClient() {
  const [preselectedOption, setPreselectedOption] = useState("");

  const scrollToBooking = (option?: string) => {
    if (option) {
      setPreselectedOption(option);
    }
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Navbar onBookNow={() => scrollToBooking()} />
      <main className="flex-1">
        <HeroSection onBookExperience={() => scrollToBooking()} />
        <AboutSection />
        <TreatmentsSection
          onSelectTreatment={(name) => scrollToBooking(name)}
        />
        <WhyChooseUsSection />
        <PackagesSection onSelectPackage={(name) => scrollToBooking(name)} />
        <PromotionalBanner onClaimOffer={() => scrollToBooking()} />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection preselectedOption={preselectedOption} />
        <LocationContactSection />
      </main>
      <Footer />
    </div>
  );
}
