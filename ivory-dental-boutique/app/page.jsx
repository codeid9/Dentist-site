import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Difference from "@/components/Difference";
import BeforeAfter from "@/components/BeforeAfter";
import Doctors from "@/components/Doctors";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Difference />
        <BeforeAfter />
        <Doctors />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
