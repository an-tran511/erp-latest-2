import type { JSX } from "solid-js";
import type {
  PolymorphicComponentProps,
  PolymorphicElementType,
} from "@/components/factory/create-polymorphic-component";
import type { ColorTokens } from "@erp/tokens/types";

export type ButtonVariant = "filled" | "light" | "outline" | "transparent" | "subtle" | "default";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

/** Color token name; must match a token file in tokens/colors (e.g. amber, dark-blue) */
export type ButtonColor = ColorTokens;

export type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Color token for the button (e.g. amber, dark-blue). Requires the matching token CSS to be loaded. */
  color?: ButtonColor;
  /** If set, button takes 100% width */
  fullWidth?: boolean;

  /** Button content (text or elements) */
  children?: JSX.Element;

  /** Content displayed on the left side */
  leftSection?: JSX.Element;

  /** Content displayed on the right side */
  rightSection?: JSX.Element;

  /** If set, shows loading state */
  loading?: boolean;

  /** Sets justify-content of inner element @default 'center' */
  justify?: JSX.CSSProperties["justify-content"];

  /** Styles API: classes for component parts */
  classes?: {
    root?: string;
    inner?: string;
    section?: string;
    label?: string;
    loader?: string;
  };
};

export type ButtonProps<T extends PolymorphicElementType = "button"> =
  PolymorphicComponentProps<T> & ButtonOwnProps;
