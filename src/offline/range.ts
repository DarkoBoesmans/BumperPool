// Audio players ask for a file in pieces ("bytes=0-", "bytes=0-1"), and Safari takes nothing else.

/** the first and last byte a Range header asks for, out of `size`; null when it can't be read or lies outside */
export function byteRange(header: string, size: number): [number, number] | null {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (!m[1] && !m[2]) || !size) return null;
  const from = m[1] ? +m[1] : Math.max(0, size - +m[2]), // "-500": the last 500
    to = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  return from <= to ? [from, to] : null;
}
