import localFont from "next/font/local";

/**
 * IBM Plex, self-hosted (SIL OFL), so the build never depends on Google
 * Fonts and nothing loads from a third party. Sans comes from @fontsource.
 * Mono is IBM's own Latin1 build from @ibm/plex-mono 2.5.0, kept in
 * src/fonts/ibm-plex-mono with its license, because the @fontsource subset
 * drops the slashed zero.
 */
export const fontSans = localFont({
  variable: "--font-sans",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

export const fontMono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "../fonts/ibm-plex-mono/IBMPlexMono-Regular-Latin1.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono/IBMPlexMono-Medium-Latin1.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-mono/IBMPlexMono-SemiBold-Latin1.woff2", weight: "600", style: "normal" },
  ],
});
