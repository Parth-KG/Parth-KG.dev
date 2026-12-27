"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FLOOD, SSPL } from "@/features/profile/data/numbers";
import { cn } from "@/lib/utils";

import { Panel, PanelHeader, PanelTitle } from "../panel";
import { CorruptionChart, FloodChart, LeakageChart } from "./charts";
import { TiltCard } from "./tilt-card";

type Fig = "leakage" | "corruption" | "flood";
type View = "chart" | "table";

const FIGS: { id: Fig; label: string; note: string; caption: string; source: string }[] = [
  {
    id: "leakage",
    label: "leakage",
    note: `One classifier, four evaluations, each more honest than the last. Figshare set, ${SSPL.slices.toLocaleString("en-US")} slices, ${SSPL.patients} patients. Ten seeds for the split rows; one seed for corruption.`,
    caption:
      "Accuracy, %. The dashed bar is the reported number; the blue bar is where ECE reaches 0.61, confident while wrong.",
    source: "neuroscan-ood · R1, R2",
  },
  {
    id: "corruption",
    label: "corruption",
    note: "The same classifier under six scanner-style corruptions at severity 5. Two families barely move it; two halve it. Under noise its confidence rose as its accuracy fell.",
    caption: `Accuracy, %, at severity 5, seed 0. A linear probe separates clean from corrupted features at AUC ${SSPL.probeAUC}: the model leans on absolute pixel intensity.`,
    source: "neuroscan-ood · R2, R3",
  },
  {
    id: "flood",
    label: "flood",
    note: `Five regressors on ${FLOOD.events.toLocaleString("en-US")} Kanto-region flood events, ${FLOOD.years}. A chronological holdout and five rolling-origin windows, with scalers fit on training rows only and the year excluded.`,
    caption:
      "RMSE, lower is better. Bars: chronological holdout, 2013 to 2020. Blue: rolling-origin mean ± sd over five windows. The two ensembles are a tie; the DNN loses every window.",
    source: "Flood-Prediction · PAUL manuscript",
  },
];

export function Results() {
  const [fig, setFig] = useState<Fig>("leakage");
  const [view, setView] = useState<View>("chart");
  const current = FIGS.find((f) => f.id === fig)!;

  return (
    <Panel id="results">
      <PanelHeader className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pb-2">
        <PanelTitle>
          Results
          <sup className="ml-1 font-mono text-sm font-normal text-muted-foreground select-none">
            ({FIGS.length})
          </sup>
        </PanelTitle>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1" role="tablist" aria-label="Figure">
            {FIGS.map((f) => (
              <Button
                key={f.id}
                role="tab"
                aria-selected={fig === f.id}
                size="sm"
                variant={fig === f.id ? "default" : "outline"}
                className="font-mono text-xs"
                onClick={() => setFig(f.id)}
              >
                {f.label}
              </Button>
            ))}
          </div>
          <span className="h-4 w-px bg-border" aria-hidden />
          <div className="flex gap-1" role="tablist" aria-label="View">
            {(["chart", "table"] as View[]).map((v) => (
              <Button
                key={v}
                role="tab"
                aria-selected={view === v}
                size="sm"
                variant={view === v ? "default" : "outline"}
                className="font-mono text-xs"
                onClick={() => setView(v)}
              >
                {v}
              </Button>
            ))}
          </div>
        </div>
      </PanelHeader>

      <div className="space-y-3 p-4">
        <p className="font-mono text-sm text-balance text-muted-foreground">{current.note}</p>

        {view === "chart" ? (
          <TiltCard>
            <figure className="m-0">
              <div className="-mx-1 overflow-x-auto px-1 [&>svg]:min-w-[560px] sm:[&>svg]:min-w-0">
                {fig === "leakage" && <LeakageChart />}
                {fig === "corruption" && <CorruptionChart />}
                {fig === "flood" && <FloodChart />}
              </div>
              <figcaption className="mt-2 flex flex-col gap-1 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between sm:gap-3">
                <span>{current.caption}</span>
                <span className="shrink-0">
                  {current.source}
                  <span className="sm:hidden"> · swipe the chart →</span>
                </span>
              </figcaption>
            </figure>
          </TiltCard>
        ) : (
          <ResultsTable fig={fig} />
        )}
      </div>
    </Panel>
  );
}

function Td({ children, className, right }: { children: React.ReactNode; className?: string; right?: boolean }) {
  return (
    <td className={cn("border-b border-edge px-2 py-2 first:pl-0 last:pr-0", right && "text-right", className)}>
      {children}
    </td>
  );
}

function ResultsTable({ fig }: { fig: Fig }) {
  const head = "border-b border-border px-2 py-2 text-left font-medium text-muted-foreground first:pl-0 last:pr-0";
  if (fig === "leakage") {
    return (
      <table className="w-full border-collapse font-mono text-sm">
        <thead>
          <tr>
            <th className={head}>Condition</th>
            <th className={cn(head, "text-right")}>Accuracy</th>
            <th className={head}>What changed</th>
          </tr>
        </thead>
        <tbody>
          <tr><Td>Leaky split</Td><Td right>{SSPL.leakyAcc}%</Td><Td className="text-muted-foreground">Random split; slices from one patient on both sides; {SSPL.seeds} seeds, sd {SSPL.sdLeaky}</Td></tr>
          <tr><Td>Grouped split</Td><Td right>{SSPL.groupedAcc}%</Td><Td className="text-muted-foreground">Split by patient; gap {SSPL.gapPts} pts [{SSPL.gapCI[0]}, {SSPL.gapCI[1]}], paired t = {SSPL.pairedT}, p &lt; 0.001; sd {SSPL.sdGrouped}</Td></tr>
          <tr><Td>Corrupted</Td><Td right>{SSPL.corruptMeanAcc}%</Td><Td className="text-muted-foreground">Mean over six corruptions at severity 5; clean {SSPL.cleanAcc}%</Td></tr>
          <tr><Td>Noise</Td><Td right className="font-medium text-info-text">{SSPL.families[5].acc}%</Td><Td className="text-muted-foreground">Worst corruption family; ECE {SSPL.eceClean} to {SSPL.eceNoise}</Td></tr>
          <tr className="text-muted-foreground"><Td>AdaBN, no labels</Td><Td right>{SSPL.adabnFrom} → {SSPL.adabnTo}%</Td><Td>Severity 3; naive histogram equalisation fell to {SSPL.histEq}%</Td></tr>
          <tr className="text-muted-foreground"><Td>Refer least-confident {SSPL.referShare}</Td><Td right>{SSPL.referFrom} → {SSPL.referTo}%</Td><Td>Temperature scaling (T = {SSPL.temperature.toFixed(1)}): ECE {SSPL.tsEceFrom} → {SSPL.tsEceTo}</Td></tr>
        </tbody>
      </table>
    );
  }
  if (fig === "corruption") {
    return (
      <table className="w-full border-collapse font-mono text-sm">
        <thead>
          <tr>
            <th className={head}>Corruption, severity 5</th>
            <th className={cn(head, "text-right")}>Accuracy</th>
            <th className={head}>Note</th>
          </tr>
        </thead>
        <tbody>
          <tr><Td>Clean</Td><Td right>{SSPL.cleanAcc}%</Td><Td className="text-muted-foreground">Reference; ECE {SSPL.eceClean}</Td></tr>
          {SSPL.families.map((f) => (
            <tr key={f.key}>
              <Td>{f.label}</Td>
              <Td right className={cn(f.key === "noise" && "font-medium text-info-text")}>{f.acc}%</Td>
              <Td className="text-muted-foreground">{f.note}</Td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <table className="w-full border-collapse font-mono text-sm">
      <thead>
        <tr>
          <th className={head}>Model</th>
          <th className={cn(head, "text-right")}>Holdout RMSE / MAE / R²</th>
          <th className={cn(head, "text-right")}>Rolling-origin RMSE</th>
        </tr>
      </thead>
      <tbody>
        {FLOOD.models.map((m, i) => (
          <tr key={m.key}>
            <Td>{m.label}</Td>
            <Td right>{m.rmse.toFixed(3)} / {m.mae.toFixed(3)} / {m.r2.toFixed(3)}</Td>
            <Td right className={cn(i < 2 && "font-medium text-info-text")}>{m.roll.toFixed(3)} ± {m.rollSd.toFixed(3)}</Td>
          </tr>
        ))}
        <tr className="text-muted-foreground">
          <Td>Unseen water systems</Td>
          <Td right>XGBoost R² {FLOOD.unseenR2}</Td>
          <Td right>RMSE {FLOOD.unseenRmse}</Td>
        </tr>
      </tbody>
    </table>
  );
}
