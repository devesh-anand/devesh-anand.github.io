// Brand names as stored in the CMS, mapped to how they're written on the box.
const DISPLAY: Record<string, string> = {
  Hotwheels: "Hot Wheels",
  miniGT: "MiniGT",
};

export const brandName = (brand: string) => DISPLAY[brand] ?? brand;
