import { permanentRedirect } from "next/navigation";

export default function LegacyCandleRedirect() {
  permanentRedirect("/cereal-boxes");
}
