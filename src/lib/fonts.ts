import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Mono only sets technology lists, all below the fold: keep it off the
// critical path instead of preloading it on every page.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

/** Font CSS variables for <html>; shared by the locale layout and the 404. */
export const fontVariables = `${geistSans.variable} ${geistMono.variable}`;
