import { CollapsibleList } from "@/components/collapsible-list";

import { RESEARCH } from "../../data/research";
import { Panel, PanelHeader, PanelTitle } from "../panel";
import { ResearchItem } from "./research-item";

export function Research() {
  return (
    <Panel id="research">
      <PanelHeader>
        <PanelTitle>
          Research
          <sup className="ml-1 font-mono text-sm text-muted-foreground select-none">
            ({RESEARCH.length})
          </sup>
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={RESEARCH}
        max={3}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <ResearchItem item={item} />}
      />
    </Panel>
  );
}
