import { permanentRedirect } from "next/navigation";

export default function LegacySustainabilityRedirect() {
  permanentRedirect("/materials-finishes");
}
