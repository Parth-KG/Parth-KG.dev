import type { Metadata } from "next";

import { PersonJsonLd } from "@/components/json-ld";
import { ScrollTop } from "@/components/scroll-top";
import { SeparatorBand } from "@/components/separator-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RESEARCH_NAV } from "@/config/site";
import { About } from "@/features/profile/components/about";
import { Awards } from "@/features/profile/components/awards";
import { Blog } from "@/features/profile/components/blog";
import { Brand } from "@/features/profile/components/brand";
import { Certifications } from "@/features/profile/components/certifications";
import { Experiences } from "@/features/profile/components/experiences";
import { Overview } from "@/features/profile/components/overview";
import { ProfileCover } from "@/features/profile/components/profile-cover";
import { ProfileHeader } from "@/features/profile/components/profile-header";
import { Projects } from "@/features/profile/components/projects";
import { Research } from "@/features/profile/components/research";
import { Results } from "@/features/profile/components/results";
import { SocialLinks } from "@/features/profile/components/social-links";
import { TeckStack } from "@/features/profile/components/teck-stack";
import { RESEARCH_INTRO } from "@/features/profile/data/user";

export const metadata: Metadata = {
  title: { absolute: "Parth Krishan Goswami · Research" },
  description:
    "Research: an evaluation audit of a brain-MRI classifier at SSPL, DRDO, and a flood-damage paper under revision at PAUL 2026. Distribution shift, calibration and evaluation design.",
  alternates: { canonical: "/research" },
  openGraph: {
    url: "/research",
    images: [{ url: "/og-research.png", width: 1200, height: 630, alt: "Parth Krishan Goswami · Research" }],
  },
};

export default function ResearchPage() {
  return (
    <>
      <PersonJsonLd />
      <SiteHeader current="/research" sections={RESEARCH_NAV} />

      <main className="max-w-screen overflow-x-clip px-2">
        <div className="mx-auto md:max-w-3xl">
          <ProfileCover />
          <ProfileHeader hatchNote={RESEARCH_INTRO.hatchNote} />
          <SeparatorBand />

          <Overview />
          <SeparatorBand />

          <Research />
          <SeparatorBand />

          <Results />
          <SeparatorBand />

          <About />
          <SeparatorBand />

          <Experiences />
          <SeparatorBand />

          <Projects />
          <SeparatorBand />

          <Blog />
          <SeparatorBand />

          <TeckStack />
          <SeparatorBand />

          <Awards />
          <SeparatorBand />

          <Certifications />
          <SeparatorBand />

          <SocialLinks />
          <SeparatorBand />

          <Brand />
          <SeparatorBand />
        </div>
      </main>

      <SiteFooter other={{ title: "Engineering", href: "/engineering", note: "products, screens and architecture" }} />
      <ScrollTop />
    </>
  );
}
