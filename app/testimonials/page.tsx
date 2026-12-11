import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import TestimonialsGrid from "@/components/TestimonialsGrid";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const testimonialsBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaTestimonialsBanner1;

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={testimonialsBanner} />
        <TestimonialsGrid />
      </main>
      <Footer />
    </div>
  );
}
