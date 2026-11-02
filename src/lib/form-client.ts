import type { FormType } from "@/lib/form-mail";

export async function submitFormRequest(
  formType: FormType,
  payload: Record<string, string> | FormData,
) {
  // The page URL travels with every submission so the mail (and the ZeeOps
  // intake that reads it) can tell which site and page the lead came from.
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  if (payload instanceof FormData) {
    if (pageUrl && !payload.get("pageUrl")) payload.set("pageUrl", pageUrl);
  } else if (pageUrl && !payload.pageUrl) {
    payload = { ...payload, pageUrl };
  }

  const body =
    payload instanceof FormData
      ? (() => {
          payload.set("formType", formType);
          return payload;
        })()
      : JSON.stringify({
          formType,
          payload,
        });

  const response = await fetch("/api/forms", {
    method: "POST",
    headers: payload instanceof FormData ? undefined : { "Content-Type": "application/json" },
    body,
  });

  const data = (await response.json().catch(() => null)) as
    | { error?: string; success?: boolean }
    | null;

  if (!response.ok) {
    throw new Error(data?.error || "Unable to send your request right now.");
  }

  return data;
}
