// Case- and accent-insensitive, like search_candidates in the database:
// "lowenfels" finds "Löwenfels", "schatzl" finds "Schätzl", "strasse" finds "Straße".
function fold(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss').toLowerCase();
}

// True when any field contains the search term. An empty term matches everything.
export function matchesSearch(term: string, ...fields: (string | null | undefined)[]) {
  const t = fold(term.trim());
  if (!t) return true;
  return fields.some(f => f != null && fold(f).includes(t));
}