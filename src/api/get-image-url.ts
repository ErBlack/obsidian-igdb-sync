export function getImageUrl(
  thumbUrl: string,
  size: "cover_small" | "cover_big_2x" | "1080p",
): string {
  return `https:${thumbUrl.replace("/t_thumb/", `/t_${size}/`)}`;
}
