// Turns a post's markdown into a short plain-text teaser.
export function excerpt(markdown: string | undefined, max = 150): string {
  if (!markdown) return "";
  const text = markdown
    .replace(/<[^>]+>/g, " ") // html tags
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> text
    .replace(/^#+\s*/gm, "") // headings
    .replace(/[*_>`~]/g, "") // emphasis, quotes, code
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:!?-]+$/, "") + "\u2026";
}

export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-NZ", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Teasers for stories that have their own designed page (no markdown body).
const customSummaries: Record<string, string> = {
  "looking-back-on-2026":
    "A year of growth, wild Wellington weather, a new home in Auckland and the incredible volunteers who show up every weekend.",
};

export function postSummary(id: string, body: string | undefined, max = 150): string {
  return customSummaries[id] ?? excerpt(body, max);
}

// Picture to show in the news list for stories with their own designed page.
export const customImages: Record<string, string> = {
  "looking-back-on-2026": "/img/news/story-2026-volunteers.jpg",
};
