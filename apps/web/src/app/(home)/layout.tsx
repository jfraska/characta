import "@/styles/home.css";
import { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // metadataBase: new URL("https://paddle-billing.vercel.app"),
  title: "Characta",
  description: "",
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <main className={`min-h-full dark`}>{children}</main>;
}
