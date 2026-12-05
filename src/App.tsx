import { useState } from "react";
import BusinessCard from "@/components/BusinessCard";
import Footer from "@/components/Footer";
import Header from "@/components/header/Header";
import { useActiveSection } from "@/hooks/useActiveSection";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Role from "@/sections/Role";

export default function App() {
  const [business, setBusiness] = useState(false);
  const { active, select } = useActiveSection(!business);
  // Both directions land at the top; entering resets scroll, leaving restores the portfolio there.
  const toggleBusiness = () => {
    setBusiness((b) => !b);
    select(null);
  };
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <Header
        active={active}
        onSelect={select}
        business={business}
        onToggleBusiness={toggleBusiness}
      />
      {business ? (
        <main id="main">
          <BusinessCard />
        </main>
      ) : (
        <>
          <main id="main">
            <Hero />
            <Role />
            <Projects />
            <About />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
