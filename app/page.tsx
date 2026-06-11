import Navbar      from "@/components/Navbar";
import Hero        from "@/components/Hero";
import StatsBar    from "@/components/StatsBar";
import Services    from "@/components/Services";
import WhyUs       from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import FAQ         from "@/components/FAQ";
import Footer      from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
