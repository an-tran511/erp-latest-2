/** Link item: renders as <a> with href */
export type NavLinkItem = {
  type: "link";
  label: string;
  href: string;
  active?: boolean;
};

/** Button item: renders as <button> with onClick */
export type NavButtonItem = {
  type: "button";
  label: string;
  onClick: () => void;
  active?: boolean;
};

export type NavItem = NavLinkItem | NavButtonItem;
