import { splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";
import type { JSX } from "solid-js";
import {
  createPolymorphicComponent,
  type PolymorphicComponentProps,
} from "@/components/factory/create-polymorphic-component";
import { mergeClasses } from "@/components/helpers/merge-classes";
import type { HeadingOwnProps, HeadingAs, HeadingColor, HeadingTruncate } from "./Heading.types";
import classes from "./Heading.module.css";

/** Default values */
const DEFAULT_AS: HeadingAs = "h2";

/** Resolve truncate value for data attribute */
function getTruncateValue(truncate: HeadingTruncate | undefined): string | undefined {
  if (truncate === "start") return "start";
  if (truncate === "end" || truncate === true) return "end";
  return undefined;
}

/** Get color CSS variable */
function getColorStyle(
  color: HeadingColor | undefined,
  highContrast: boolean | undefined,
): JSX.CSSProperties {
  if (!color) return {};

  const step = highContrast ? "12" : "11";
  return {
    "--heading-color": `var(--${color}-${step})`,
    "--heading-color-high-contrast": `var(--${color}-12)`,
  } as JSX.CSSProperties;
}

export const Heading = createPolymorphicComponent<"h2", HeadingOwnProps>(function Heading(props) {
  const [local, others] = splitProps(props as PolymorphicComponentProps<"h2", HeadingOwnProps>, [
    "component",
    "as",
    "size",
    "weight",
    "align",
    "trim",
    "wrap",
    "truncate",
    "color",
    "highContrast",
    "lineClamp",
    "classes",
    "class",
    "ref",
    "children",
    "style",
  ]);

  // Resolved element
  const element = () => local.component ?? local.as ?? DEFAULT_AS;

  // Styles
  const style = (): JSX.CSSProperties => ({
    ...getColorStyle(local.color, local.highContrast),
    ...(local.lineClamp != null && {
      "--heading-line-clamp": local.lineClamp.toString(),
    }),
    ...(typeof local.style === "object" ? local.style : {}),
  });

  // Class names
  const rootClass = () => mergeClasses(classes.heading, local.classes?.root, local.class);

  // Data attributes
  const truncateValue = () => getTruncateValue(local.truncate);

  return (
    <Dynamic
      component={element()}
      ref={local.ref}
      class={rootClass()}
      style={style()}
      data-size={local.size}
      data-weight={local.weight}
      data-align={local.align}
      data-trim={local.trim}
      data-wrap={local.wrap}
      data-truncate={truncateValue()}
      data-line-clamp={local.lineClamp != null ? "" : undefined}
      data-high-contrast={local.highContrast || undefined}
      {...others}
    >
      {local.children}
    </Dynamic>
  );
});
