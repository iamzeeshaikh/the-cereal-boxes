import { permanentRedirect } from "next/navigation";

export default function LegacyProductDetailRedirect() {
  permanentRedirect("/cereal-boxes");
}
