export function playlistUrl(input:string) {
  try {
    const url = new URL(input)
    if (url.origin !== 'https://open.spotify.com' || url.username || url.password) return
    if (!/^\/(?:intl-[a-z]{2}\/)?playlist\/[A-Za-z0-9]{22}\/?$/.test(url.pathname)) return
    return url.href
  } catch { return undefined }
}
