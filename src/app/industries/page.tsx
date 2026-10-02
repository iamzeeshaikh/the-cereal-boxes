import { permanentRedirect } from "next/navigation";

export default function LegacyIndustriesRedirect() {
  permanentRedirect("/industries-uses");
}
