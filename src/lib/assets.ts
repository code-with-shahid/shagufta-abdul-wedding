export function assetUrl(path: string) {
  const cleaned = path.replace(/^\.\//, '').replace(/^\//, '')
  return `${import.meta.env.BASE_URL}${cleaned}`
}
