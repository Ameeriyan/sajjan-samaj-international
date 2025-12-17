import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Quote from "@/components/Quote";
import Stats from "@/components/Stats";
import Initiatives from "@/components/Initiatives";
import Testimonials from "@/components/Testimonials";
import SocialMedia from "@/components/SocialMedia";
import DonateCTA from "@/components/DonateCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Quote />
      <Stats />
      <Initiatives />
      <Testimonials />
      <SocialMedia />
      <DonateCTA />
      <Footer />
    </>
  );
}
