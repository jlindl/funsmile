import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import { rootMetadata } from "@/lib/seo";
import "@/app/globals.css";

export const metadata: Metadata = rootMetadata();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell market="us">{children}</SiteShell>;
}
