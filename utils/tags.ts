export function parseTags(input: string | undefined): string[] | undefined {
  if (!input || !input.trim()) return undefined;
  return input.split(',').map((t) => t.trim()).filter(Boolean);
}

export function tagsToInput(tags: string[] | undefined): string {
  return tags ? tags.join(', ') : '';
}
