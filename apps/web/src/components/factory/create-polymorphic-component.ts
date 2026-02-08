import type { ComponentProps, JSX } from "solid-js";

/** Element type: intrinsic tag only ('button', 'a', etc.). */
export type PolymorphicElementType = keyof JSX.IntrinsicElements;

/** Props for intrinsic element C. */
export type PolymorphicPropsOf<C extends PolymorphicElementType> = ComponentProps<C>;

/** Ref type for intrinsic element C. */
export type PolymorphicRef<C extends PolymorphicElementType> = JSX.IntrinsicElements[C] extends {
  ref?: infer R;
}
  ? R
  : never;

/** Optional `component` prop to switch the rendered element (e.g. 'button' | 'a'). */
export type PolymorphicComponentProp<C extends PolymorphicElementType> = {
  component?: C;
};

/** Base: own Props + component + ref + class. */
type PolymorphicPropsBase<C extends PolymorphicElementType, Props = object> = Props &
  PolymorphicComponentProp<C> & {
    ref?: PolymorphicRef<C>;
    class?: string;
  };

/** Props for a polymorphic component: element C's props + own Props + component + ref + class. */
export type PolymorphicComponentProps<C extends PolymorphicElementType, Props = object> = Omit<
  PolymorphicPropsOf<C>,
  "ref" | "class"
> &
  PolymorphicPropsBase<C, Props>;

/** Polymorphic component: (props) => JSX.Element, generic over element C. */
export type PolymorphicComponent<DefaultType extends PolymorphicElementType, Props = object> = <
  C extends PolymorphicElementType = DefaultType,
>(
  props: PolymorphicComponentProps<C, Props>,
) => JSX.Element;

/** Creates a polymorphic component (button or anchor, etc.). */
export function createPolymorphicComponent<
  DefaultType extends PolymorphicElementType,
  Props = object,
>(
  component: <C extends PolymorphicElementType = DefaultType>(
    props: PolymorphicComponentProps<C, Props>,
  ) => JSX.Element,
): PolymorphicComponent<DefaultType, Props> {
  return component as PolymorphicComponent<DefaultType, Props>;
}
