import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const aboutBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaAboutBanner1;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={aboutBanner} />
        <About showButton={false} />
        <Process />
      </main>
      <Footer />
    </div>
  );
}
