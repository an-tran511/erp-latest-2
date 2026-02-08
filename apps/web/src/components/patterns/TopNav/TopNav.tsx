import { For } from "solid-js";
import { TopNavItem } from "./TopNavItem";
import type { NavItem } from "./TopNav.types";

export type TopNavProps = {
  items: NavItem[];
  class?: string;
  "aria-label"?: string;
};

export function TopNav(props: TopNavProps) {
  return (
    <nav class={props.class} aria-label={props["aria-label"] ?? "Main"}>
      <For each={props.items} fallback={null}>
        {(item) => <TopNavItem item={item} />}
      </For>
    </nav>
  );
}
