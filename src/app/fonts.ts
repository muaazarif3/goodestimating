import { Archivo, JetBrains_Mono } from "next/font/google";

/**
 * Global font system.
 * - Archivo: headings, body copy, navigation, buttons (variable font, 100–900).
 * - JetBrains Mono: section labels, technical data, statistics, numbering.
 * Both are self-hosted by next/font and exposed as CSS variables.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});
