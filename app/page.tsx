import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import OnDemandServices from "@/components/OnDemandServices";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Portfolio from "@/components/Portfolio";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Monta as seções da página institucional na ordem definida com o cliente.
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Packages />
        <OnDemandServices />
        <About />
        <WhyUs />
        <Portfolio />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
