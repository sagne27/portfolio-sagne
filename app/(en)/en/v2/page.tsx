import V2Page from "@/components/v2/Page";
import { en as c } from "@/lib/content-en";
import { v2 } from "@/lib/v2";

export default function Page() {
  return <V2Page c={c} t={v2.en} />;
}
