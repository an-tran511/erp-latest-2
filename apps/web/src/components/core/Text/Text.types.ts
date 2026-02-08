import type { JSX } from "solid-js";
import type {
  PolymorphicComponentProps,
  PolymorphicElementType,
} from "@/components/factory/create-polymorphic-component";
import type { ColorTokens } from "@erp/tokens/types";

/** Allowed semantic text elements (Radix-style) */
export type TextAs = "span" | "p" | "div" | "label";

/** Text sizes (1–9, matches typography.css and Heading scale) */
export type TextSize = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

/** Font weight options */
export type TextWeight = "light" | "regular" | "medium" | "bold";

/** Text alignment */
export type TextAlign = "left" | "center" | "right";

/** Leading trim (half-leading control for vertical rhythm) */
export type TextTrim = "normal" | "start" | "end" | "both";

/** Text wrap options */
export type TextWrap = "wrap" | "nowrap" | "pretty" | "balance";

/** Truncate with ellipsis */
export type TextTruncate = boolean;

/** Color token name */
export type TextColor = ColorTokens;

export type TextOwnProps = {
  /** Render as span, p, div, or label @default 'span' */
  as?: TextAs;

  /** Size (1–9, uses --font-size-N, --line-height-N from typography) */
  size?: TextSize;

  /** Font weight @default 'regular' */
  weight?: TextWeight;

  /** Text alignment */
  align?: TextAlign;

  /** Leading trim for vertical spacing */
  trim?: TextTrim;

  /** Text wrapping behavior */
  wrap?: TextWrap;

  /** Truncate with ellipsis when overflow */
  truncate?: TextTruncate;

  /** Color token (e.g. slate-11, indigo-11) */
  color?: TextColor;

  /** Higher contrast color (e.g. step 12) */
  highContrast?: boolean;

  /** Children content */
  children?: JSX.Element;

  /** Styles API */
  classes?: {
    root?: string;
  };
};

export type TextProps<T extends PolymorphicElementType = "span"> = PolymorphicComponentProps<T> &
  TextOwnProps;
