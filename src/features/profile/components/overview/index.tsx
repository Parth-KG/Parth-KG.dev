import { FingerprintIcon, GlobeIcon, GraduationCapIcon, MapPinIcon } from "lucide-react";

import { Icons } from "@/components/icons";
import { AVAILABILITY, EDUCATION_LINE, ORCID, USER } from "@/features/profile/data/user";

import { Panel, PanelContent } from "../panel";
import { EmailItem } from "./email-item";
import { IntroItem } from "./intro-item";
import { JobItem } from "./job-item";

export function Overview({ variant = "research" }: { variant?: "research" | "engineering" }) {
  return (
    <Panel>
      <h2 className="sr-only">Overview</h2>

      <PanelContent className="space-y-2">
        {variant === "research" ? (
          <>
            {USER.jobs.map((job) => (
              <JobItem key={job.company} title={job.title} company={job.company} website={job.website} />
            ))}
            <IntroItem icon={GraduationCapIcon} content={EDUCATION_LINE} href="https://msit.in" />
            <IntroItem icon={MapPinIcon} content={USER.address} />
            <EmailItem email={USER.email} />
            <IntroItem icon={GlobeIcon} content="parthkg.hashnode.dev" href={USER.website} />
            <IntroItem icon={FingerprintIcon} content={`orcid.org/${ORCID}`} href={`https://orcid.org/${ORCID}`} />
          </>
        ) : (
          <>
            <p className="pb-1 text-base leading-snug font-medium text-balance">{AVAILABILITY}</p>
            <IntroItem
              icon={Icons.project}
              content="Ships Python and ML systems · open to applied ML, research engineering and systems roles, Delhi NCR or remote"
            />
            <IntroItem
              icon={GraduationCapIcon}
              content={`${EDUCATION_LINE} · Research Intern, SSPL DRDO, summer 2026`}
              href="https://msit.in"
            />
            <IntroItem icon={MapPinIcon} content="Delhi NCR, India" />
            <EmailItem email={USER.email} />
            <IntroItem icon={Icons.github} content="github.com/Parth-KG · 12 public repos" href="https://github.com/Parth-KG" />
            <IntroItem
              icon={Icons.linkedin}
              content="linkedin.com/in/parth-krishan-goswami"
              href="https://www.linkedin.com/in/parth-krishan-goswami/"
            />
          </>
        )}
      </PanelContent>
    </Panel>
  );
}
