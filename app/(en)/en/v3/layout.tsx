import { v2Fonts } from "@/components/v2/fonts";
import { v2Metadata } from "@/components/v2/meta";
import { en as c } from "@/lib/content-en";
import { v3 } from "@/lib/v2";

export const metadata = v2Metadata(c, v3.en, "v3");

export default function V3Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v2 ${v2Fonts}`}>{children}</div>;
}
