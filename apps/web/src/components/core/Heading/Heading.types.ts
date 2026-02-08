import type { JSX } from "solid-js";
import type {
  PolymorphicComponentProps,
  PolymorphicElementType,
} from "@/components/factory/create-polymorphic-component";
import { ColorTokens } from "@erp/tokens/types";

/** Allowed semantic heading elements */
export type HeadingAs = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

/** Heading sizes (xs - 6xl scale) */
export type HeadingSize = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

/** Font weight options */
export type HeadingWeight = "light" | "regular" | "medium" | "bold";

/** Text alignment */
export type HeadingAlign = "left" | "center" | "right";

/** Leading trim options */
export type HeadingTrim = "normal" | "start" | "end" | "both";

/** Text wrap options */
export type HeadingWrap = "wrap" | "nowrap" | "pretty" | "balance";

/** Truncation options */
export type HeadingTruncate = boolean | "start" | "end";

/** Color token name */
export type HeadingColor = ColorTokens;

export type HeadingOwnProps = {
  /** Semantic heading element to render @default 'h2' */
  as?: HeadingAs;

  /** Heading size (xs - 6xl) @default '2xl' */
  size?: HeadingSize;

  /** Font weight @default 'bold' */
  weight?: HeadingWeight;

  /** Text alignment */
  align?: HeadingAlign;

  /** Leading trim */
  trim?: HeadingTrim;

  /** Text wrapping behavior */
  wrap?: HeadingWrap;

  /** Truncate text with ellipsis */
  truncate?: HeadingTruncate;

  /** Color token */
  color?: HeadingColor;

  /** High contrast mode for better readability */
  highContrast?: boolean;

  /** Number of lines to clamp (line-clamp) */
  lineClamp?: number;

  /** Children content */
  children?: JSX.Element;

  /** Styles API: classes for component parts */
  classes?: {
    root?: string;
  };
};

export type HeadingProps<T extends PolymorphicElementType = "h2"> = PolymorphicComponentProps<T> &
  HeadingOwnProps;
