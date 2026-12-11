import { createHmac, timingSafeEqual } from "crypto";

/**
 * Public link for a quotation or invoice PDF. The token is the document id plus an HMAC of it,
 * keyed with PAYLOAD_SECRET, so it cannot be guessed. Anyone with the link can download that one PDF.
 */
export const shareSecretReady = () => Boolean(process.env.PAYLOAD_SECRET);

const signature = (id: string) =>
  createHmac("sha256", process.env.PAYLOAD_SECRET || "")
    .update(`st-documents-share:${id}`)
    .digest("hex")
    .slice(0, 40);

export const shareToken = (id: string | number) =>
  `${id}-${signature(String(id))}`;

/** Returns the document id when the token is valid, otherwise null. */
export const parseShareToken = (token: string): string | null => {
  const match = /^(\d+)-([a-f0-9]{40})$/.exec(token);
  if (!match) return null;
  const expected = Buffer.from(signature(match[1]));
  const given = Buffer.from(match[2]);
  return given.length === expected.length && timingSafeEqual(given, expected)
    ? match[1]
    : null;
};
