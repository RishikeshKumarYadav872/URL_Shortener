import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/marketing/Hero";
import ShortenForm from "@/components/shortener/ShortenForm";
import Features from "@/components/marketing/Features";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ShortenForm />
      <Features />
      <Footer />
    </main>
  );
}
