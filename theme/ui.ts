import { Bricolage_Grotesque } from "next/font/google";

export const bricolage400 = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "400",
});

export const bricolage500 = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "500",
});

export const bricolage600 = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "600",
});

export const bricolage700 = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "700",
});

export const fontFamily = {
  satoshi300: "font-satoshi300",
  satoshi400: "font-satoshi400",
  satoshi500: "font-satoshi500",
  satoshi700: "font-satoshi700",
  bricolage400: bricolage400.className,
  bricolage500: bricolage500.className,
  bricolage600: bricolage600.className,
  bricolage700: bricolage700.className,
};
