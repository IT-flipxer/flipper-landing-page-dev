import { fontFamily } from "@/theme/ui";
import clsx from "clsx";
import React from "react";

interface IFont {
  variant?: keyof typeof _variantsMapping;
  size?: "xxs" | "xs" | "sm" | "base" | "lg" | "xl" | "xxl";
  fontType?: keyof typeof fontFamily;
  color?: keyof typeof colors;
  children: React.ReactNode;
  className?: string;
  underline?: boolean;
  capitalize?: boolean;
}

const _variantsMapping = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  body: "p",
  span: "span",
};

const colors = {
  primary: "text-primary",
  primary300: "text-primary300",
  foreground: "text-background",
  grey500: "text-grey500",
  grey800: "text-grey800",
  grey700: "text-grey700",
  grey900: "text-grey900",
  grey450: "text-grey450",
  grey400: "text-grey400",
  grey350: "text-grey350",
  grey200: "text-grey200",
  grey100: "text-grey100",
  accent: "text-accent",
  accent300: "text-accent300",
  error: "text-error",
  black: "text-black",
  white: "text-white",
  offWhite: "text-[#faf9f6]",
  lightGray: "text-[#848484]",
};

export const Font: React.FC<IFont> = ({
  variant = "body",
  fontType = "satoshi400",
  size = "base",
  children,
  color = "black",
  className = "",
  underline,
  capitalize,
}) => {
  const Component = variant ? _variantsMapping[variant] : "p";

  const fontSizeClasses = {
    xxs: "text-[clamp(0.7rem,1.5vw,0.75rem)] leading-[1.3]",
    xs: "text-[clamp(0.75rem,1.7vw,0.825rem)] leading-[1.4]",
    sm: "text-[clamp(0.825rem,2vw,1rem)] leading-[1.5]",
    base: "text-[clamp(1rem,2vw,1.4rem)] leading-[1.55]",
    lg: "text-[clamp(1.25rem,2.5vw,1.5rem)] leading-[1.65]",
    xl: "text-[clamp(1.5rem,3vw,1.75rem)] leading-[1.7]",
    xxl: "text-[clamp(1.8rem,3.5vw,2rem)] leading-[1.75]",
  };

  const sizeClass = fontSizeClasses[size];

  const colorClass = colors[color];

  const fonts = {
    bricolage400: fontFamily.bricolage400,
    bricolage500: fontFamily.bricolage500,
    bricolage600: fontFamily.bricolage600,
    bricolage700: fontFamily.bricolage700,
    satoshi300: fontFamily.satoshi300,
    satoshi400: fontFamily.satoshi400,
    satoshi500: fontFamily.satoshi500,
    satoshi700: fontFamily.satoshi700,
  };

  //   const fontClass = fonts[fontType as keyof typeof fontFamily];
  const fontClass = fonts[fontType];

  return React.createElement(
    Component,
    {
      className: clsx(
        underline && "underline",
        capitalize && "capitalize",
        fontClass,
        sizeClass,
        colorClass,
        className, // <– guaranteed last
      ),
    },
    children,
  );
};
