import type { ReactNode } from "react";

/** Page-width wrapper used by every case-study block (same as the home sections). */
export const caseContainer = "mx-auto w-full max-w-[1440px] px-5 md:px-14";

/** Where a block switches from its phone layout/copy to its desktop one. */
export type Breakpoint = "sm" | "md" | "lg";

// Static class names (Tailwind only sees full strings).
const showBelow: Record<Breakpoint, string> = {
  sm: "sm:hidden",
  md: "md:hidden",
  lg: "lg:hidden",
};
const showFrom: Record<Breakpoint, string> = {
  sm: "hidden sm:inline",
  md: "hidden md:inline",
  lg: "hidden lg:inline",
};
const showFromBlock: Record<Breakpoint, string> = {
  sm: "hidden sm:block",
  md: "hidden md:block",
  lg: "hidden lg:block",
};

export const hideFrom = showBelow;
export const blockFrom = showFromBlock;

/**
 * Shows `short` on small screens and `long` from `at` up.
 * With no `short`, `long` is shown everywhere. Hidden copies use
 * display:none, so screen readers only ever read one of them.
 */
export function Swap({
  long,
  short,
  at = "sm",
}: {
  long: ReactNode;
  short?: ReactNode;
  at?: Breakpoint;
}) {
  if (short === undefined || short === long) return <>{long}</>;
  return (
    <>
      <span className={showBelow[at]}>{short}</span>
      <span className={showFrom[at]}>{long}</span>
    </>
  );
}
