import type { JSX } from "solid-js";
import { mergeClasses } from "@/components/helpers/merge-classes";
import classes from "./SectionHeader.module.css";
import { Button } from "@/components/core";
import { AiOutlineSearch } from "solid-icons/ai";

export type SectionHeaderProps = {
  /** Left slot: usually breadcrumb + page title */
  leftSection: JSX.Element;
  /** Right slot: usually actions (button group, filters, etc.) */
  rightSection?: JSX.Element;
  /** Optional class for the root */
  class?: string;
};

export function SectionHeader(props: SectionHeaderProps) {
  return (
    <div class={classes.wrapper}>
      <header class={mergeClasses(classes.root, props.class)} data-section-header>
        <div data-section-header-left>{props.leftSection}</div>
        {props.rightSection != null && <div data-section-header-right>{props.rightSection}</div>}
      </header>
      <div class={classes.controls}>
        <Button variant="light">Filter</Button>
        <div class={classes.searchWrapper}>
          <span class={classes.searchIcon} aria-hidden="true">
            <AiOutlineSearch />
          </span>
          <input
            type="search"
            class={classes.search}
            placeholder="Search"
            aria-label="Search"
          />
        </div>
      </div>
    </div>
  );
}
