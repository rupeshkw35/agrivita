import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import ServicesGrid from "@/components/ServicesGrid";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const servicesBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaServicesBanner1;

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={servicesBanner} />
        <ServicesGrid />
      </main>
      <Footer />
    </div>
  );
}
