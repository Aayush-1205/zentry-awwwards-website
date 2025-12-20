import About from "@/components/About";
import HeroSection from "@/components/Hero-Section";
import Navbar from "@/components/Navbar";

const Page = () => {
  return (
    <main className="min-h-screen w-screen overflow-x-hidden relative">
      <Navbar />
      <HeroSection />
      <About />
    </main>
  );
};

export default Page;
