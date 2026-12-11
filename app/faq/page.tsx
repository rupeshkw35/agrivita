import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const faqBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaFAQBanner1;

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={faqBanner} />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
