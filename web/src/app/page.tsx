import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";
import { Awards } from "@/components/sections/Awards";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { OpenSource } from "@/components/sections/OpenSource";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

/**
 * Home page: composes the section components in display order. Section order
 * should match `navSections` in src/lib/content.ts.
 */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-fg"
      >
        Skip to content
      </a>
      <SiteNavigation />
      <main id="main" className="divide-y divide-line">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <OpenSource />
        <Awards />
        <Education />
      </main>
      <SiteFooter />
    </>
  );
}
