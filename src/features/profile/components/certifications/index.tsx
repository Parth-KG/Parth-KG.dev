import { LanguagesIcon } from "lucide-react";

import { CollapsibleList } from "@/components/collapsible-list";

import { CERTIFICATIONS, LANGUAGES } from "../../data/certifications";
import { IntroItem } from "../overview/intro-item";
import { Panel, PanelHeader, PanelTitle } from "../panel";
import { CertificationItem } from "./certification-item";

export function Certifications() {
  return (
    <Panel id="certs">
      <PanelHeader>
        <PanelTitle>Certifications</PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={CERTIFICATIONS}
        max={8}
        renderItem={(item) => <CertificationItem certification={item} />}
      />

      <div className="screen-line-before border-t border-edge px-4 py-3">
        <IntroItem icon={LanguagesIcon} content={LANGUAGES} />
      </div>
    </Panel>
  );
}
