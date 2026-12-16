import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/profile";
import { ProjectFeature } from "./ProjectFeature";

export function Projects() {
  const [payment, darts, tv, telecom] = projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="shell py-24 md:py-40">
      <SectionHeading id="projects-title" title="Selected projects" intro="Four products Kamal has tested. The artwork is illustrative, not product screenshots." />

      {/* Opening spread: full-width image beside its story */}
      <ProjectFeature project={payment} className="grid gap-x-14 lg:grid-cols-12 lg:items-end" imageClassName="lg:col-span-8" textClassName="lg:col-span-4 lg:mt-0" sizes="(min-width: 1024px) 62vw, 100vw" />

      {/* Offset pair */}
      <div className="mt-28 grid gap-x-10 gap-y-24 md:mt-44 md:grid-cols-12">
        <ProjectFeature project={darts} className="md:col-span-6" textClassName="max-w-md" sizes="(min-width: 768px) 48vw, 100vw" />
        <ProjectFeature project={tv} className="md:col-span-5 md:col-start-8 md:pt-48" textClassName="max-w-md" sizes="(min-width: 768px) 38vw, 100vw" />
      </div>

      {/* Closing spread, mirrored */}
      <ProjectFeature project={telecom} className="mt-28 grid gap-x-14 md:mt-44 lg:grid-cols-12 lg:items-center" imageClassName="lg:col-span-7 lg:col-start-6 lg:row-start-1" textClassName="lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:mt-0" sizes="(min-width: 1024px) 55vw, 100vw" />
    </section>
  );
}
