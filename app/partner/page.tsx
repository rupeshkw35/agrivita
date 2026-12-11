import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const partnerBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaPartnerBanner1;

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={partnerBanner} />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}
