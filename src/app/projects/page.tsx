import { ContactSection } from "@/components/ContactSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pt-20">
        <SectionHeader
          as="h1"
          title="Websites"
          intro={`${projects.length} live sites, built with React and Node, Shopify, and WordPress. Each one opens in a new tab.`}
        />
        <ProjectsShowcase />
      </div>
      <ContactSection />
    </>
  );
}
