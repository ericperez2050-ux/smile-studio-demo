import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBand from "@/components/TrustBand";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import Philosophy from "@/components/Philosophy";
import BeforeAfter from "@/components/BeforeAfter";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import CTAFinal from "@/components/CTAFinal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBand />
      <StatsBar />
      <Services />
      <Philosophy />
      <BeforeAfter />
      <Team />
      <Testimonials />
      <Process />
      <FAQ />
      <CTAFinal />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
