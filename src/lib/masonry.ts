/**
 * Masonry that keeps DOM (newest-first) order: the grid uses 1px rows and each
 * item spans its own height, so auto-placement drops it into the first column
 * that frees up.
 */
export function masonry(grid: HTMLElement) {
  grid.classList.add("masonry");
  const gap = () => parseFloat(getComputedStyle(grid).columnGap) || 0;

  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const item = entry.target as HTMLElement;
      const height = entry.borderBoxSize[0].blockSize;
      item.style.gridRowEnd = `span ${Math.ceil(height + gap())}`;
    }
  });

  for (const item of grid.children) observer.observe(item);
}
