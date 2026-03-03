/** Generate a document ID from source text. */
export function documentId(text: string): string {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    hash = ((hash << 5) - hash + ch) | 0;
  }
  return `d-${(hash >>> 0).toString(36)}`;
}

/** Generate a section ID from index and title. */
export function sectionId(index: number, title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 30);
  return `s-${index}-${slug}`;
}
