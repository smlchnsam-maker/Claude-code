export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-MY", {
    month: "long",
    day: "numeric",
  });
}
