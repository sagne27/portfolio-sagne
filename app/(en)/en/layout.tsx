import type { Viewport } from "next";
import Shell, { buildMetadata } from "@/components/Shell";
import { en } from "@/lib/content-en";

export const metadata = buildMetadata(en);
export const viewport: Viewport = { themeColor: "#0c0f14" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Shell c={en}>{children}</Shell>;
}
