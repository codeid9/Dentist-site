import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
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

      <main className="p-4">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Doctors />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
