import { Outlet, createRootRoute } from "@tanstack/solid-router";
import { AppShell } from "@/layouts/AppShell";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
