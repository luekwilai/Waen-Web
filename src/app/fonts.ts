import localFont from "next/font/local"

// Variable in weight and width: headings widen as they scroll into view.
export const studioLatin = localFont({
  src: "./fonts/instrument-sans-variable.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-w27-latin",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  adjustFontFallback: false,
})

export const studioThai = localFont({
  src: "./fonts/noto-sans-thai-variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-w27-thai",
  declarations: [
    { prop: "font-stretch", value: "62.5% 100%" },
    { prop: "unicode-range", value: "U+0E01-0E3E, U+0E40-0E5B, U+200C-200D, U+25CC" },
  ],
  adjustFontFallback: false,
})
