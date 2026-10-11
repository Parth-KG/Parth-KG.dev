import type { Person, ProfilePage, WithContext } from "schema-dts";

import { SITE_INFO } from "@/config/site";
import { ORCID, USER } from "@/features/profile/data/user";

export function PersonJsonLd() {
  const person: Person = {
    "@type": "Person",
    name: USER.displayName,
    givenName: USER.firstName,
    familyName: USER.lastName,
    identifier: `https://orcid.org/${ORCID}`,
    image: `${SITE_INFO.url}${USER.avatar}`,
    url: SITE_INFO.url,
    email: "mailto:parthkrishangoswami@gmail.com",
    sameAs: [
      `https://orcid.org/${ORCID}`,
      "https://github.com/Parth-KG",
      "https://www.linkedin.com/in/parth-krishan-goswami/",
      "https://parthkg.hashnode.dev",
    ],
    affiliation: { "@type": "CollegeOrUniversity", name: "Maharaja Surajmal Institute of Technology, GGSIPU" },
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
  };
  const page: WithContext<ProfilePage> = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: USER.dateCreated,
    mainEntity: person,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(page).replace(/</g, "\\u003c") }}
    />
  );
}
