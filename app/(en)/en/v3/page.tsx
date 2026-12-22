import V2Page from "@/components/v2/Page";
import { en as c } from "@/lib/content-en";
import { v3 } from "@/lib/v2";

export default function Page() {
  return <V2Page c={c} t={v3.en} variant="v3" />;
}
