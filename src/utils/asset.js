export function asset(path) {
  const base = import.meta.env.BASE_URL
  if (!path) return path
  return base + String(path).replace(/^(\.\/)+/, '').replace(/^\/+/, '')
}
