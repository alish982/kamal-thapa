import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { TextLink } from "@/components/ui/TextLink";
import type { Project } from "@/content/profile";

interface Props {
  project: Project;
  className?: string;
  imageClassName?: string;
  textClassName?: string;
  sizes: string;
}

export function ProjectFeature({ project, className = "", imageClassName = "", textClassName = "", sizes }: Props) {
  return (
    <article className={className}>
      <RevealImage {...project.image} sizes={sizes} className={imageClassName} />
      <Reveal className={`mt-8 ${textClassName}`}>
        <h3 className="text-4xl md:text-5xl">{project.name}</h3>
        <p className="mt-4 font-serif text-2xl leading-snug text-rust">{project.summary}</p>
        <h4 className="sr-only">Contribution</h4>
        <ul className="mt-5 space-y-3">{project.contribution.map((c) => <li key={c}>{c}</li>)}</ul>
        <p className="mt-6 text-sm text-muted"><span className="sr-only">Technologies: </span>{project.tools.join(", ")}</p>
        <div className="mt-4 flex gap-8">
          {project.links.map((l) => <TextLink key={l.href} {...l} context={project.name} />)}
        </div>
      </Reveal>
    </article>
  );
}
