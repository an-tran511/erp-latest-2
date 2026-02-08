import { Show } from "solid-js";
import { Button } from "@/components/core";
import type { NavItem, NavLinkItem, NavButtonItem } from "./TopNav.types";

const navItemButtonProps = {
  variant: "subtle" as const,
  size: "sm" as const,
  color: "slate" as const,
  style: { "font-weight": "400" as const },
};

export type TopNavItemProps = {
  item: NavItem;
};

export function TopNavItem(props: TopNavItemProps) {
  return (
    <Show
      when={props.item.type === "link"}
      fallback={
        <Button {...navItemButtonProps} onClick={(props.item as NavButtonItem).onClick}>
          {props.item.label}
        </Button>
      }
    >
      <Button component="a" href={(props.item as NavLinkItem).href} {...navItemButtonProps}>
        {props.item.label}
      </Button>
    </Show>
  );
}
