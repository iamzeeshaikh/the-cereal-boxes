import { permanentRedirect } from "next/navigation";

export default function LegacyQuoteRedirect() {
  permanentRedirect("/request-a-quote");
}
