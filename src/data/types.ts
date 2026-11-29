import type { StaticImageData } from "next/image";

export type Room = {
  n?: string;
  name: string;
  device?: string;
  access?: string;
  sqft?: string;
  image: string | StaticImageData;
  theme: string;
  wide?: boolean;
  fill?: boolean;
  banner?: boolean;
};

export type ThemeStyle = {
  border: string;
  tint: string;
  label: string;
  bg: string;
  kicker: string;
  device: string;
};
