import type { Metadata } from "next";

import { PersonJsonLd } from "@/components/json-ld";
import { SeparatorBand } from "@/components/separator-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Doors } from "@/features/home/components/doors";
import { HomeHero } from "@/features/home/components/home-hero";
import { SocialLinks } from "@/features/profile/components/social-links";

export const metadata: Metadata = {
  title: { absolute: "Parth Krishan Goswami" },
  description:
    "Parth Krishan Goswami: machine learning evaluation, distribution shift and calibration. Research intern at SSPL, DRDO. Two pages: research and engineering.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Parth Krishan Goswami" }],
  },
};

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <SiteHeader current="/" />

      <main className="max-w-screen overflow-x-clip px-2">
        <div className="mx-auto md:max-w-3xl">
          <HomeHero />
          <SeparatorBand />
          <Doors />
          <SeparatorBand />
          <SocialLinks />
          <SeparatorBand />
        </div>
      </main>

      <SiteFooter
        others={[
          { title: "Research", href: "/research", note: "studies, results and writing" },
          { title: "Engineering", href: "/engineering", note: "products, screens and architecture" },
        ]}
      />
    </>
  );
}
