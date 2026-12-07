import { AiVideosShowcase } from "@/components/AiVideosShowcase";
import { ContactSection } from "@/components/ContactSection";
import { SectionHeader } from "@/components/SectionHeader";
import { aiVideos } from "@/data/aiVideos";

export default function AiVideosPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pt-20">
        <SectionHeader
          as="h1"
          title="AI videos"
          intro={`${aiVideos.length} videos made with AI video, voice and animation tools: a short film, a series, ads, explainers, kids' poems and cleaning reels.`}
        />
        <AiVideosShowcase />
      </div>
      <ContactSection />
    </>
  );
}
