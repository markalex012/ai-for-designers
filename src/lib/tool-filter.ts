/** Pure shared filtering rule, used by the catalogue UI and focused tests. */
export function matchesTool(text: string, categories: string, status: string, query: string, category: string, selectedStatus: string): boolean {
  const words = query.normalize('NFKC').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const haystack = text.normalize('NFKC').toLocaleLowerCase();
  return (!category || categories.split(' ').includes(category)) && (!selectedStatus || status === selectedStatus) && words.every(word => haystack.includes(word));
}
