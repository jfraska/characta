import "@/styles/dashboard.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { SidebarInset, SidebarProvider } from "@repo/ui/components/ui/sidebar";
import { AppSidebar } from "@repo/ui/components/container/app-sidebar";
import { SiteHeader } from "@repo/ui/components/container/site-header";

export const metadata: Metadata = {
  // metadataBase: new URL("https://paddle-billing.vercel.app"),
  title: "Characta",
  description: "",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
