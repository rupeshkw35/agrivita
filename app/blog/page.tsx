import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import BlogsGrid from "@/components/BlogsGrid";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const blogsBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaBlogsBanner1;

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={blogsBanner} />
        <BlogsGrid />
      </main>
      <Footer />
    </div>
  );
}
