import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
// import MountedProvider from "@/providers/mounted.provider";
import { Toaster } from "@repo/ui/components/ui/sonner";
const inter = Inter({ subsets: ["latin"] });

// import AuthProvider from "@/providers/auth.provider";

export const metadata: Metadata = {
  title: "Characta",
  description: "created by fraska",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.className}`}>
          {/* <AuthProvider> */}
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* <MountedProvider> */}
            {children}
            {/* </MountedProvider> */}
            <Toaster />
          </ThemeProvider>
          {/* </AuthProvider> */}
        </body>
      </html>
    </>
  );
}
