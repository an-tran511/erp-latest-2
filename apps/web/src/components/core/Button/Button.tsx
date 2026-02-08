import { splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";
import type { JSX } from "solid-js";
import {
  createPolymorphicComponent,
  type PolymorphicComponentProps,
} from "@/components/factory/create-polymorphic-component";
import type { ButtonOwnProps, ButtonColor, ButtonSize } from "./Button.types";
import classes from "./Button.module.css";
import {
  DEFAULT_BUTTON_COLOR,
  DEFAULT_BUTTON_SIZE,
  defaultVariantResolver,
  getSizeVars,
  getVariantVars,
} from "./Button.vars";
import { mergeClasses } from "@/components/helpers/merge-classes";
import { usePressState } from "@/components/helpers/use-press-state";
import { Loader } from "@/components/core";

export const Button = createPolymorphicComponent<"button", ButtonOwnProps>(function Button(props) {
  const [local, others] = splitProps(props as PolymorphicComponentProps<"button", ButtonOwnProps>, [
    "component",
    "variant",
    "size",
    "color",
    "fullWidth",
    "leftSection",
    "rightSection",
    "loading",
    "justify",
    "classes",
    "class",
    "ref",
    "children",
    "style",
  ]);

  // Resolved props
  const component = () => local.component ?? "button";
  const variant = () => defaultVariantResolver(local.variant);
  const size = (): ButtonSize => local.size ?? DEFAULT_BUTTON_SIZE;
  const color = (): ButtonColor => local.color ?? DEFAULT_BUTTON_COLOR;
  const isDisabled = () => local.loading || (others as Record<string, unknown>).disabled === true;

  // Press state
  const press = usePressState(() => !isDisabled());

  // Styles
  const style = (): JSX.CSSProperties => ({
    ...getSizeVars(size()),
    ...getVariantVars(variant(), color()),
    ...(local.style as JSX.CSSProperties),
    "--button-justify": local.justify,
  });

  // Class names
  const rootClass = () => mergeClasses(classes.button, local.classes?.root, local.class);
  const innerClass = () => mergeClasses(classes.button__inner, local.classes?.inner);
  const sectionClass = () => mergeClasses(classes.button__section, local.classes?.section);
  const labelClass = () => mergeClasses(classes.button__label, local.classes?.label);
  const loaderClass = () => mergeClasses(classes.button__loader, local.classes?.loader);

  return (
    <Dynamic
      component={component()}
      ref={local.ref}
      class={rootClass()}
      style={style()}
      type={component()}
      data-variant={variant()}
      data-pressed={press.isPressed() || undefined}
      data-block={local.fullWidth || undefined}
      data-loading={local.loading || undefined}
      data-with-left-section={local.leftSection ? true : undefined}
      data-with-right-section={local.rightSection ? true : undefined}
      onPointerDown={press.handlePointerDown}
      onPointerUp={press.handlePointerUp}
      onPointerLeave={press.handlePointerLeave}
      onPointerCancel={press.handlePointerCancel}
      {...others}
    >
      <span class={innerClass()}>
        {local.leftSection && (
          <span class={sectionClass()} data-position="left">
            {local.leftSection}
          </span>
        )}
        <span class={labelClass()}>{local.children}</span>
        {local.rightSection && (
          <span class={sectionClass()} data-position="right">
            {local.rightSection}
          </span>
        )}
      </span>
      <div class={loaderClass()}>
        <Loader size="1em" class={classes["button__loader-icon"]} />
      </div>
    </Dynamic>
  );
});
