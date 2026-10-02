import { permanentRedirect } from "next/navigation";

export default function LegacyIndustryDetailRedirect() {
  permanentRedirect("/industries-uses");
}
