const DIACRITIC_MAP: Record<string, string> = {
  č: "c",
  Č: "C",
  ć: "c",
  Ć: "C",
  š: "s",
  Š: "S",
  ž: "z",
  Ž: "Z",
  đ: "d",
  Đ: "D",
};

/**
 * Silkscreen (the pixel display font) technically has glyphs for
 * Serbian diacritics via the latin-ext subset, but they're small,
 * disconnected marks that read as broken rather than intentional —
 * confirmed by testing several free alternatives (Jersey 10/15,
 * VT323, Press Start 2P, DotGothic16, Pixelify Sans): none both
 * render the diacritics cleanly *and* match Silkscreen's bold blocky
 * weight, so swapping fonts would trade one visible problem for a
 * site-wide identity change nobody asked for.
 *
 * Used only for pixel-font post titles — never for prose body text,
 * metadata, or anywhere Fraunces/Geist Sans already render these
 * characters correctly.
 */
export function pixelSafeText(text: string): string {
  return text.replace(/[čČćĆšŠžŽđĐ]/g, (ch) => DIACRITIC_MAP[ch] ?? ch);
}
