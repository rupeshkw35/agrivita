import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import TeamDetail from "@/components/TeamDetail";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent, PageBannerVariant } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const teamItems = content.Agrivita.sections.Team.variants.AgrivitaTeam1.items;
const teamBannerBase =
  content.Agrivita.sections.PageBanner.variants.AgrivitaTeamBanner1;

export function generateStaticParams() {
  const uniqueSlugs = Array.from(new Set(teamItems.map((item) => item.slug)));
  return uniqueSlugs.map((slug) => ({ slug }));
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = teamItems.find((item) => item.slug === slug);

  if (!member) {
    notFound();
  }

  const bannerData: PageBannerVariant = {
    ...teamBannerBase,
    title: member.name.toUpperCase(),
    currentLabel: member.name.toUpperCase(),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={bannerData} />
        <TeamDetail member={member} />
      </main>
      <Footer />
    </div>
  );
}
