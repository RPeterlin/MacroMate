import Features from "../../components/LandingPage/Features";
import Footer from "../../components/LandingPage/Footer";
import Hero from "@/components/LandingPage/Hero";
import Testimonials from "../../components/LandingPage/Testimonials";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Features />
      <Testimonials />
    </main>
  );
}
