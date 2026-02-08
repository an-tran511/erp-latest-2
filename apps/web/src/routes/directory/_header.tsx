import { createFileRoute, Outlet } from "@tanstack/solid-router";
import { AppHeader } from "@/layouts";
import { ModuleSwitcher } from "@/components/patterns/ModuleSwitcher";
import { TopNav } from "@/components/patterns/TopNav";
import DirectoryIcon from "@/assets/icons/directory.svg?solid";
import { DIRECTORY_MODULE_NAV_ITEMS } from "./-directory.types";
import { Separator } from "@/components/core";
import styles from "@/layouts/AppHeader.module.css";

export const Route = createFileRoute("/directory/_header")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <AppHeader>
        <AppHeader.LeftSection>
          <ModuleSwitcher
            label="Danh Bạ"
            icon={<DirectoryIcon style={{ width: "1.25rem", height: "1.25rem" }} aria-hidden />}
          />
          <Separator orientation="vertical" size={1} class={styles.divider} />
          <TopNav items={DIRECTORY_MODULE_NAV_ITEMS} class={styles.topnav} />
        </AppHeader.LeftSection>
        <AppHeader.RightSection />
      </AppHeader>
      <Outlet />
    </>
  );
}
