const HASHTAG_REGEX = /#[\p{L}\p{N}_]+/gu;
const HASHTAG_ONLY_LINE_REGEX = /^(?:\s*#[\p{L}\p{N}_]+\s*)+$/u;

export function parseInstagramCaption(caption = '') {
  const normalized = String(caption ?? '').replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return { title: '', body: '', tags: [] };
  }

  const rawTags = normalized.match(HASHTAG_REGEX) ?? [];
  const tags = Array.from(new Set(rawTags));

  const lines = normalized.split('\n');
  const contentLines = lines.filter(
    (line) => !HASHTAG_ONLY_LINE_REGEX.test(line)
  );

  while (contentLines.length > 0 && !contentLines[0].trim()) {
    contentLines.shift();
  }
  while (
    contentLines.length > 0 &&
    !contentLines[contentLines.length - 1].trim()
  ) {
    contentLines.pop();
  }

  if (contentLines.length === 0) {
    return { title: '', body: '', tags };
  }

  const rawTitle = contentLines[0]
    .replace(HASHTAG_REGEX, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const bodyLines = contentLines.slice(1);
  while (bodyLines.length > 0 && !bodyLines[0].trim()) {
    bodyLines.shift();
  }

  const body = bodyLines
    .map((line) => line.replace(HASHTAG_REGEX, '').trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return {
    title: rawTitle,
    body,
    tags,
  };
}
