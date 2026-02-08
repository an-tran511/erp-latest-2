import type { JSX } from "solid-js";

/** Separator orientation */
export type SeparatorOrientation = "horizontal" | "vertical";

/** Separator size (1 = smallest extent, 4 = full width/height) */
export type SeparatorSize = 1 | 2 | 3 | 4;

/** Separator line style */
export type SeparatorVariant = "solid" | "dashed" | "dotted";

/** Label position (only for horizontal) */
export type SeparatorLabelPosition = "left" | "center" | "right";

/** Color token name */
export type SeparatorColor =
  | "slate"
  | "black"
  | "amber"
  | "red"
  | "green"
  | "blue"
  | "indigo"
  | "cyan"
  | "orange"
  | "crimson";

export type SeparatorProps = {
  /** Separator orientation @default 'horizontal' */
  orientation?: SeparatorOrientation;

  /** Line thickness in pixels (1–4) @default 1 */
  size?: SeparatorSize;

  /** Line style @default 'solid' */
  variant?: SeparatorVariant;

  /** Color token for the separator line */
  color?: SeparatorColor;

  /** Label content (only visible when horizontal) */
  label?: JSX.Element;

  /** Label position @default 'center' */
  labelPosition?: SeparatorLabelPosition;

  /** If true, removes semantic role (decorative only) */
  decorative?: boolean;

  /** Additional class name */
  class?: string;

  /** Inline styles */
  style?: JSX.CSSProperties;

  /** Styles API: classes for component parts */
  classes?: {
    root?: string;
    label?: string;
  };
};
