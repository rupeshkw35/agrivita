import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const contactBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaContactBanner1;

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={contactBanner} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
