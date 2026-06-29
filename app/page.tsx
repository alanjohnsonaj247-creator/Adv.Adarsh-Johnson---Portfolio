import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import PracticeAreas from "@/components/PracticeAreas";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Scroll Progress Bar at the top of the viewport */}
      <ScrollProgress />

      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Education />
        <Experience />
        <PracticeAreas />
        <Achievements />
        <Skills />
        <Contact />
      </main>

      {/* Corporate Legal Footer */}
      <Footer />
    </div>
  );
}
