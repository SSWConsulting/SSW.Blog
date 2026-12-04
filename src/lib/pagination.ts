/** Page numbers to show, with `null` for a gap, e.g. 1 … 4 5 6 … 20. */
export function pageWindow(current: number, total: number): (number | null)[] {
  const shown = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  return shown.flatMap((page, i) => {
    const gap = i === 0 ? 1 : page - shown[i - 1];
    if (gap === 2) return [page - 1, page];
    if (gap > 2) return [null, page];
    return [page];
  });
}
