"use client";

import { useState } from "react";
import { MediaPlaceholder } from "../MediaPlaceholder";
import { StepFlow, type FlowStep } from "../StepFlow";

export type PipelineStage = FlowStep & {
  /** Placeholder caption for this stage's screenshot. */
  screen: string;
};

/**
 * The 8-stage pipeline. On desktop the stages are toggle buttons that
 * switch the screenshot panel below; phones get the vertical list only.
 */
export function PipelineExplorer({ stages, initial = 1 }: { stages: PipelineStage[]; initial?: number }) {
  const [selected, setSelected] = useState(initial);
  const stage = stages[selected];
  const number = String(selected + 1).padStart(2, "0");

  return (
    <div className="lg:pt-5">
      <StepFlow
        steps={stages}
        ariaLabel="Pipeline stages"
        columns={4}
        gap={69}
        rowGap={112}
        mobile="trunk"
        selectedIndex={selected}
        onSelect={setSelected}
        controls="stage-screen"
      />
      <div className="mt-[107px] hidden lg:block" aria-live="polite">
        <MediaPlaceholder
          id="stage-screen"
          barLabel={`Stage ${number} — ${stage.title}`}
          label={stage.screen}
          aspectClass="sm:aspect-[1328/640]"
        />
      </div>
    </div>
  );
}
