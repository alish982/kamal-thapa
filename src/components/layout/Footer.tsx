import { ArrowUp } from "lucide-react";
import { TextLink } from "@/components/ui/TextLink";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="bg-sand">
      <div className="shell flex flex-col items-center gap-6 py-12 text-center text-sm">
        <p className="font-serif text-2xl tracking-[0.22em]">KAMAL THAPA</p>
        <ul className="flex flex-wrap justify-center gap-8">
          {profile.links.map((link) => <li key={link.href}><TextLink {...link} /></li>)}
          <li><a className="underline-grow" href={`mailto:${profile.email}`}>Email</a></li>
          <li><a className="underline-grow inline-flex items-center gap-1" href="#home">Back to top <ArrowUp size={16} strokeWidth={1.25} aria-hidden="true" /></a></li>
        </ul>
        <div className="stitch w-full text-stone" aria-hidden="true" />
        <p className="text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
