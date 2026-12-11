import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import ServiceDetail from "@/components/ServiceDetail";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent, PageBannerVariant } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const servicesData =
  content.Agrivita.sections.ServicesPage.variants.AgrivitaServicesPage1;
const serviceDetailBannerBase =
  content.Agrivita.sections.PageBanner.variants.AgrivitaServiceDetailBanner1;

export function generateStaticParams() {
  return servicesData.items.map((item) => ({ slug: item.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.items.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const bannerData: PageBannerVariant = {
    ...serviceDetailBannerBase,
    title: service.title.toUpperCase(),
    currentLabel: service.title.toUpperCase(),
    backgroundImage: service.image,
    backgroundAlt: service.imageAlt,
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={bannerData} />
        <ServiceDetail
          service={service}
          allServices={servicesData.items}
          sidebar={servicesData.sidebar}
        />
      </main>
      <Footer />
    </div>
  );
}
