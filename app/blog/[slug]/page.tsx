import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import BlogDetail from "@/components/BlogDetail";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent, PageBannerVariant } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const blogItems =
  content.Agrivita.sections.BlogsPage.variants.AgrivitaBlogsPage1.items;
const blogDetailBannerBase =
  content.Agrivita.sections.PageBanner.variants.AgrivitaBlogDetailBanner1;

export function generateStaticParams() {
  return blogItems.map((item) => ({ slug: item.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogItems.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  const recentBlogs = blogItems
    .filter((item) => item.slug !== slug)
    .slice(0, 4);

  const bannerData: PageBannerVariant = {
    ...blogDetailBannerBase,
    title: blog.title.toUpperCase(),
    currentLabel: blog.category,
    backgroundImage: blog.image,
    backgroundAlt: blog.imageAlt,
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={bannerData} />
        <BlogDetail blog={blog} recentBlogs={recentBlogs} />
      </main>
      <Footer />
    </div>
  );
}
