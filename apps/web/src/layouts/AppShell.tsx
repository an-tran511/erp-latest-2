import { type JSX } from "solid-js";
import styles from "./AppShell.module.css";

export function AppShell({ children }: { children: JSX.Element }) {
  return <div class={styles.app__shell}>{children}</div>;
}
