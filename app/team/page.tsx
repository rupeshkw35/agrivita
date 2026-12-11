import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import Team from "@/components/Team";
import Footer from "@/components/Footer";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const teamBanner =
  content.Agrivita.sections.PageBanner.variants.AgrivitaTeamBanner1;

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageBanner data={teamBanner} />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
