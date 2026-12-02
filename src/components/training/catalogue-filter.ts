export const filterKeys = ['strand', 'level', 'sector', 'role', 'mode'] as const;

export function searchTerms(query: string): string[] {
  return query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

export function matchesCourse(
  data: Record<string, string | undefined>,
  search: string,
  terms: string[],
  filters: FormData,
): boolean {
  return terms.every((term) => search.includes(term)) && filterKeys.every((key) => {
    const selected = filters.get(key);
    return !selected || (data[key] ?? '').split(' ').includes(String(selected));
  });
}
