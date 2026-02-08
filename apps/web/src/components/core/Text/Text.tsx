import { splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";
import type { JSX } from "solid-js";
import {
  createPolymorphicComponent,
  type PolymorphicComponentProps,
} from "@/components/factory/create-polymorphic-component";
import { mergeClasses } from "@/components/helpers/merge-classes";
import type { TextOwnProps, TextAs, TextColor } from "./Text.types";
import classes from "./Text.module.css";

const DEFAULT_AS: TextAs = "span";

function getColorStyle(
  color: TextColor | undefined,
  highContrast: boolean | undefined,
): JSX.CSSProperties {
  if (!color) return {};

  const step = highContrast ? "12" : "11";
  return {
    "--text-color": `var(--${color}-${step})`,
    "--text-color-high-contrast": `var(--${color}-12)`,
  } as JSX.CSSProperties;
}

export const Text = createPolymorphicComponent<"span", TextOwnProps>(function Text(props) {
  const [local, others] = splitProps(props as PolymorphicComponentProps<"span", TextOwnProps>, [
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
    "classes",
    "class",
    "ref",
    "children",
    "style",
  ]);

  const element = () => local.component ?? local.as ?? DEFAULT_AS;

  const style = (): JSX.CSSProperties => ({
    ...getColorStyle(local.color, local.highContrast),
    ...(typeof local.style === "object" ? local.style : {}),
  });

  const rootClass = () => mergeClasses(classes.text, local.classes?.root, local.class);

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
      data-truncate={local.truncate || undefined}
      data-high-contrast={local.highContrast || undefined}
      {...others}
    >
      {local.children}
    </Dynamic>
  );
});
