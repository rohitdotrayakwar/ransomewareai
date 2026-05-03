import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import FinalCta from "@/components/landing/FinalCta";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <FinalCta />
      </main>
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-100 bg-white">
        &copy; {new Date().getFullYear()} RansomGuard AI. All rights reserved.
      </footer>
    </div>
  );
}
