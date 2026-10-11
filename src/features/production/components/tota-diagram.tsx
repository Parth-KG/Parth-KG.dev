import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

import { Layer, ParallaxStage } from "./parallax-stage";

const card = "rounded-xl border border-border bg-background px-3.5 py-2.5";

const ADAPTERS = [
  { file: "telegram_bot.py", note: "webhook · text + voice" },
  { file: "whatsapp_bot.py", note: "Flask + Twilio · voice" },
  { file: "discord_bot.py", note: "/use · signed webhook" },
];

const ENGINE_FNS = ["transcribe_audio", "process_text", "to_english", "correct_english", "synthesize_speech"];
const SERVICES = ["gpt-oss-20b · Groq", "Gladia", "gTTS"];

/** Tota's architecture: the engine at the back, the adapters in front. */
export function TotaDiagram() {
  return (
    <>
      <TotaStacked className="sm:hidden" />
      <TotaStage className="max-sm:hidden" />
    </>
  );
}

/** Phone layout: the same three tiers, stacked, no parallax. */
function TotaStacked({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-2", className)}>
      <p className="font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">adapters · one file each</p>
      <div className="grid gap-2">
        {ADAPTERS.map((a) => (
          <div key={a.file} className={card}>
            <span className="block font-mono text-xs font-semibold">{a.file}</span>
            <span className="text-[13px] text-muted-foreground">{a.note}</span>
          </div>
        ))}
        <div className={cn(card, "border-dashed")}>
          <span className="block font-mono text-xs font-semibold text-muted-foreground">a fourth platform</span>
          <span className="text-[13px] text-muted-foreground">one file, not a rewrite</span>
        </div>
      </div>
      <p className="pt-2 font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">engine · never imports a platform</p>
      <div className={card}>
        <p className="font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">
          engine.py · plain strings in, plain strings out
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ENGINE_FNS.map((f) => (
            <Tag key={f}>{f}</Tag>
          ))}
        </div>
      </div>
      <p className="pt-2 font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">services behind the engine</p>
      <div className="flex flex-wrap gap-1.5">
        {SERVICES.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </div>
  );
}

function TotaStage({ className }: { className?: string }) {
  return (
    <ParallaxStage
      className={cn(
        className,
        "h-[340px] overflow-hidden rounded-xl border border-edge",
        "[--pattern-foreground:var(--color-zinc-950)]/5 dark:[--pattern-foreground:var(--color-white)]/5",
        "bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center"
      )}
    >
      <Layer depth={-14} className="inset-x-0 top-[13%] text-center">
        <span
          className="font-mono text-6xl font-semibold tracking-tight text-transparent select-none sm:text-7xl"
          style={{ WebkitTextStroke: "1px color-mix(in oklch, var(--muted-foreground) 45%, transparent)" }}
        >
          engine.py
        </span>
      </Layer>

      <Layer depth={8} className="inset-x-[8%] top-[48%] sm:inset-x-[14%]">
        <div className={card}>
          <p className="font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">
            engine.py · plain strings in, plain strings out
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {ENGINE_FNS.map((f) => (
              <Tag key={f}>{f}</Tag>
            ))}
          </div>
        </div>
      </Layer>

      <Layer depth={22} className="top-[12%] left-[3%]">
        <div className={card}>
          <span className="block font-mono text-xs font-semibold">telegram_bot.py</span>
          <span className="text-[13px] text-muted-foreground">webhook · text + voice</span>
        </div>
      </Layer>
      <Layer depth={28} className="top-[9%] left-[36%]">
        <div className={card}>
          <span className="block font-mono text-xs font-semibold">whatsapp_bot.py</span>
          <span className="text-[13px] text-muted-foreground">Flask + Twilio · voice</span>
        </div>
      </Layer>
      <Layer depth={32} className="top-[15%] right-[3%]">
        <div className={card}>
          <span className="block font-mono text-xs font-semibold">discord_bot.py</span>
          <span className="text-[13px] text-muted-foreground">/use · signed webhook</span>
        </div>
      </Layer>
      <Layer depth={36} className="right-[5%] bottom-[9%]">
        <div className={cn(card, "border-dashed")}>
          <span className="block font-mono text-xs font-semibold text-muted-foreground">a fourth platform</span>
          <span className="text-[13px] text-muted-foreground">one file, not a rewrite</span>
        </div>
      </Layer>
      <Layer depth={40} className="bottom-[10%] left-[4%]">
        <div className="flex gap-1.5">
          {SERVICES.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </Layer>
    </ParallaxStage>
  );
}
