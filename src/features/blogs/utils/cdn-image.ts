/**
 * Asks Cloudinary for a resized WebP/AVIF copy instead of the original upload.
 * Any other URL is returned unchanged.
 */
export function cdnImage(url: string, width: number): string {
  return url.replace(
    /^(https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/,
    `$1f_auto,q_auto,c_limit,w_${width}/`
  )
}
