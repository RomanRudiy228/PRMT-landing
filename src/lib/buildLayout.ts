import type { GalleryLayout } from "@/types/gallery";

/**
 * Mission geometry: scattered grid rows with primary + optional secondary cells.
 * Empty cells are -1 spacers.
 */
export function buildLayout(count: number, cols: number): GalleryLayout {
  const rows: GalleryLayout = [];
  let placed = 0;
  let r = 0;

  while (placed < count) {
    const row: number[] = Array.from({ length: cols }, () => -1);
    const a = (r * 2 + (r % 2)) % cols;
    row[a] = placed;
    placed += 1;

    if (r % 3 === 0 && placed < count) {
      let b = (a + 2) % cols;
      if (b === a) b = (a + 1) % cols;
      row[b] = placed;
      placed += 1;
    }

    rows.push(row);
    r += 1;
  }

  return rows;
}

export function getGalleryCols(width: number): number {
  if (width < 640) return 2;
  if (width < 1024) return 3;
  return 4;
}
