// A single broken/missing product image (e.g. corrupt upload, deleted file, slow CDN)
// used to render as a solid black tile — the browser's default for a failed <img> with
// no fallback. This swaps it for a small on-brand "no image" placeholder instead.
export const PRODUCT_IMAGE_FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fdf8f4'/%3E%3Cg stroke='%23c47e8c' stroke-width='2.5' fill='none' opacity='0.55'%3E%3Crect x='110' y='130' width='180' height='140' rx='10'/%3E%3Ccircle cx='155' cy='170' r='16'/%3E%3Cpath d='M110 245 L165 195 L210 235 L245 205 L290 250'/%3E%3C/g%3E%3Ctext x='200' y='300' font-family='sans-serif' font-size='13' fill='%239a7e7e' text-anchor='middle'%3EImage unavailable%3C/text%3E%3C/svg%3E";

/** Attach as an <img onError={...}> handler to swap a genuinely broken (404/corrupt) image. */
export function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src !== PRODUCT_IMAGE_FALLBACK) {
    img.src = PRODUCT_IMAGE_FALLBACK;
  }
}

// A malformed upload (e.g. a 1x1 test placeholder) is a perfectly valid image file —
// onError never fires for it, it just renders as a single stretched-out color filling
// the whole tile. Catch that on load instead by rejecting anything implausibly tiny for
// a real product photo.
const MIN_PLAUSIBLE_DIMENSION = 40;

/** Attach as an <img onLoad={...}> handler to catch a "valid" but unusably tiny image. */
export function handleImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (
    img.src !== PRODUCT_IMAGE_FALLBACK &&
    (img.naturalWidth < MIN_PLAUSIBLE_DIMENSION || img.naturalHeight < MIN_PLAUSIBLE_DIMENSION)
  ) {
    img.src = PRODUCT_IMAGE_FALLBACK;
  }
}
