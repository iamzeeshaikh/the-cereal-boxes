import { permanentRedirect } from "next/navigation";

export default function LegacyProductsRedirect() {
  permanentRedirect("/cereal-boxes");
}
