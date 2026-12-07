import { ContactSection } from "@/components/ContactSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { SectionHeader } from "@/components/SectionHeader";

export default function ProjectsPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pt-20">
        <SectionHeader
          as="h1"
          title="Projects"
          intro="A selection of my work, from full-stack web applications to Shopify stores and WordPress websites. All projects are live and available to explore."
        />
        <ProjectsShowcase />
      </div>
      <ContactSection />
    </>
  );
}
