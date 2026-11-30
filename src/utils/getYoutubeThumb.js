export function getYoutubeThumb(videoId = '') {
  if (!videoId) {
    return '';
  }
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
