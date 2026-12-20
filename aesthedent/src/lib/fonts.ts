import { Fraunces, Geist } from "next/font/google";

export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal"],
  variable: "--font-fraunces",
  display: "optional",
});

export const frauncesItalic = Fraunces({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-fraunces-italic",
  display: "optional",
  preload: true,
});

export const geist = Geist({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-geist-sans",
  display: "optional",
});
