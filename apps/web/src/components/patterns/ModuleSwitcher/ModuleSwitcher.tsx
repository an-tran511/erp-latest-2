import styles from "./ModuleSwitcher.module.css";
import { type JSX } from "solid-js";

export function ModuleSwitcher({ label, icon }: { label: string; icon: JSX.Element }) {
  return (
    <div class={styles.switcher}>
      {icon}
      <span class={styles.label}>{label}</span>
      <span class={styles.chevron} aria-hidden>
        expand_more
      </span>
    </div>
  );
}
