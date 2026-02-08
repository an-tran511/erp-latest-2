import { createToken, createTokenizer, resolveTokens } from "@solid-primitives/jsx-tokenizer";
import type { JSX } from "solid-js";
import styles from "./AppHeader.module.css";

type LeftSectionData = { id: "LeftSection"; props: { children?: JSX.Element } };
type RightSectionData = { id: "RightSection"; props: { children?: JSX.Element } };
type HeaderTokenData = LeftSectionData | RightSectionData;

const headerTokenizer = createTokenizer<HeaderTokenData>({ name: "AppHeader" });

const LeftSectionToken = createToken(
  headerTokenizer,
  (props: { children?: JSX.Element }) => ({ id: "LeftSection", props }),
  (props) => <>{props.children}</>,
);

const RightSectionToken = createToken(
  headerTokenizer,
  (props: { children?: JSX.Element }) => ({ id: "RightSection", props }),
  (props) => <>{props.children}</>,
);

export function AppHeader(props: { children?: JSX.Element }) {
  const tokens = resolveTokens(headerTokenizer, () => props.children);
  const left = () => tokens().find((t) => t.data.id === "LeftSection");
  const right = () => tokens().find((t) => t.data.id === "RightSection");

  return (
    <header class={styles.header}>
      <div class={styles.left}>{left()}</div>
      <div class={styles.right}>{right()}</div>
    </header>
  );
}

AppHeader.LeftSection = LeftSectionToken;
AppHeader.RightSection = RightSectionToken;
