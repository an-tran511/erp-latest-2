import type { ButtonColor, ButtonSize, ButtonVariant } from "./Button.types";

/** Default values; single source of truth for component and resolvers */
export const DEFAULT_BUTTON_VARIANT: ButtonVariant = "filled";
export const DEFAULT_BUTTON_SIZE: ButtonSize = "md";
export const DEFAULT_BUTTON_COLOR: ButtonColor = "indigo";

/** CSS variable names used by .button */
export type ButtonSizeVars = {
  "--button-height": string;
  "--button-padding-x": string;
  "--button-fz": string;
};

export type ButtonVariantVars = {
  "--button-bg": string;
  "--button-bg-hover": string;
  "--button-border": string;
  "--button-border-hover"?: string;
  "--button-color": string;
  "--button-color-hover": string;
  "--button-focus-color": string;
};

const SIZES: ButtonSize[] = ["xs", "sm", "md", "lg", "xl"];

/** Maps button size to @erp/tokens typography scale (--font-size-1 … --font-size-5) */
const SIZE_TO_FONT_STEP: Record<ButtonSize, string> = {
  xs: "1",
  sm: "1",
  md: "2",
  lg: "2",
  xl: "3",
};

/** References CSS tokens defined in Button.module.css (heights/padding) and @erp/tokens (font-size) */
const SIZE_VARS: Record<ButtonSize, ButtonSizeVars> = Object.fromEntries(
  SIZES.map((size) => [
    size,
    {
      "--button-height": `var(--button-height-${size})`,
      "--button-padding-x": `var(--button-padding-x-${size})`,
      "--button-fz": `var(--font-size-${SIZE_TO_FONT_STEP[size]})`,
    },
  ]),
) as Record<ButtonSize, ButtonSizeVars>;

/** Per-variant token names (e.g. '9', 'contrast'); 'transparent' is literal. */
const VARIANT_TOKEN_MAP: Record<
  ButtonVariant,
  {
    bg: string;
    bgHover: string;
    border: string;
    borderHover?: string;
    color: string;
    colorHover: string;
  }
> = {
  filled: {
    bg: "9",
    bgHover: "10",
    border: "transparent",
    color: "contrast",
    colorHover: "contrast",
  },
  light: {
    bg: "3",
    bgHover: "4",
    border: "transparent",
    color: "11",
    colorHover: "12",
  },
  outline: {
    bg: "transparent",
    bgHover: "surface",
    border: "7",
    borderHover: "8",
    color: "11",
    colorHover: "11",
  },
  transparent: {
    bg: "transparent",
    bgHover: "transparent",
    border: "transparent",
    color: "11",
    colorHover: "12",
  },
  subtle: {
    bg: "transparent",
    bgHover: "4",
    border: "transparent",
    color: "11",
    colorHover: "12",
  },
  default: {
    bg: "transparent",
    bgHover: "transparent",
    border: "7",
    borderHover: "7",
    color: "12",
    colorHover: "12",
  },
};

function tokenToVar(color: ButtonColor, token: string): string {
  return token === "transparent" ? "transparent" : `var(--${color}-${token})`;
}

export function getSizeVars(size: ButtonSize): ButtonSizeVars {
  return SIZE_VARS[size];
}

/** Default variant always uses slate (text 12, border 7); others use the `color` prop. */
export function getVariantVars(variant: ButtonVariant, color: ButtonColor): ButtonVariantVars {
  const m = VARIANT_TOKEN_MAP[variant];
  const resolvedColor = variant === "default" ? "slate" : color;
  const v = (t: string) => tokenToVar(resolvedColor, t);
  return {
    "--button-bg": v(m.bg),
    "--button-bg-hover": v(m.bgHover),
    "--button-border": v(m.border),
    ...(m.borderHover != null && { "--button-border-hover": v(m.borderHover) }),
    "--button-color": v(m.color),
    "--button-color-hover": v(m.colorHover),
    "--button-focus-color": v("8"),
  };
}

export function defaultVariantResolver(variant: ButtonVariant | undefined): ButtonVariant {
  return variant ?? DEFAULT_BUTTON_VARIANT;
}
