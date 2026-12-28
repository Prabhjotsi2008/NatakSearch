export function stripHtml(html) {
  if (!html) return "No summary available.";

  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent || "").trim();
}