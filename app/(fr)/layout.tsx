import type { Viewport } from "next";
import Shell, { buildMetadata } from "@/components/Shell";
import { fr } from "@/lib/content";

export const metadata = buildMetadata(fr);
export const viewport: Viewport = { themeColor: "#0c0f14" };

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <Shell c={fr}>{children}</Shell>;
}
