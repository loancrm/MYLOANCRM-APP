export function ensureHttps(url:any) {
  if (!url) return url; // handle empty or null values
  if (!/^https?:\/\//i.test(url)) {
    return 'https://' + url;
  }
  return url;
}
