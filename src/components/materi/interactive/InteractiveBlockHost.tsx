"use client";

import { InteractiveBlock } from "@/types/curriculum";
import { TimelineBuilder } from "./TimelineBuilder";
import { VennLab } from "./VennLab";
import { DeretDetective } from "./DeretDetective";
import { XYTester } from "./XYTester";
import { SwipeBaku } from "./SwipeBaku";
import { ScenarioBranching } from "./ScenarioBranching";
import { FiguralLab } from "./FiguralLab";

interface InteractiveBlockHostProps {
  block: InteractiveBlock;
  onComplete?: () => void;
}

export function InteractiveBlockHost({
  block,
  onComplete,
}: InteractiveBlockHostProps) {
  if (!block) return null;

  switch (block.type) {
    case "timeline_builder":
      return (
        <TimelineBuilder
          items={block.data?.items || []}
          title={block.title}
          onComplete={onComplete}
        />
      );

    case "venn_lab":
      return <VennLab />;

    case "deret_detective":
      return <DeretDetective />;

    case "xy_tester":
      return <XYTester />;

    case "swipe_baku":
      return <SwipeBaku />;

    case "branching_scenario":
      return <ScenarioBranching />;

    case "figural_lab":
      return <FiguralLab />;

    default:
      return (
        <div className="p-4 rounded-xl bg-subtle border border-subtle text-xs text-muted">
          Komponen interaktif <code>{block.type}</code> siap dimainkan.
        </div>
      );
  }
}

