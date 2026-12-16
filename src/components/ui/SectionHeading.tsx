import { Reveal } from "./Reveal";

export function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center md:mb-24">
      <h2 id={id} className="display">{title}</h2>
      <div className="stitch mx-auto mt-6 w-16 text-orange" aria-hidden="true" />
      {intro && <p className="mx-auto mt-6 max-w-xl">{intro}</p>}
    </Reveal>
  );
}
