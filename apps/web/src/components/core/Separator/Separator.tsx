import { splitProps, Show } from "solid-js";
import type { JSX } from "solid-js";
import { mergeClasses } from "@/components/helpers/merge-classes";
import type { SeparatorProps, SeparatorColor } from "./Separator.types";
import classes from "./Separator.module.css";

/** Get color CSS variable */
function getColorStyle(color: SeparatorColor | undefined): JSX.CSSProperties {
  if (!color) return {};
  return {
    "--separator-color": `var(--${color}-6)`,
  } as JSX.CSSProperties;
}

export function Separator(props: SeparatorProps) {
  const [local, others] = splitProps(props, [
    "orientation",
    "size",
    "variant",
    "color",
    "label",
    "labelPosition",
    "decorative",
    "class",
    "style",
    "classes",
  ]);

  // Defaults
  const orientation = () => local.orientation ?? "horizontal";
  const size = () => local.size ?? 1;
  const hasLabel = () => local.label != null && orientation() === "horizontal";

  // Styles
  const style = (): JSX.CSSProperties => ({
    ...getColorStyle(local.color),
    ...(typeof local.style === "object" ? local.style : {}),
  });

  // Class names
  const rootClass = () => mergeClasses(classes.root, local.classes?.root, local.class);

  const labelClass = () => mergeClasses(classes.label, local.classes?.label);

  return (
    <div
      role={local.decorative ? undefined : "separator"}
      aria-orientation={local.decorative ? undefined : orientation()}
      class={rootClass()}
      style={style()}
      data-orientation={orientation()}
      data-size={size()}
      data-variant={local.variant}
      data-with-label={hasLabel() || undefined}
      {...others}
    >
      <Show when={hasLabel()}>
        <span class={labelClass()} data-position={local.labelPosition}>
          {local.label}
        </span>
      </Show>
    </div>
  );
}
