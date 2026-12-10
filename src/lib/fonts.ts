import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Font CSS variables for <html>; shared by the locale layout and the 404. */
export const fontVariables = `${geistSans.variable} ${geistMono.variable}`;
