import {
  PiGearSixLight,
  PiGridFourLight,
  PiHandbagSimpleLight,
  PiPercentLight,
  PiSparkleLight,
  PiSquaresFourLight,
} from "react-icons/pi";

export const adminNavLinks = [
  { href: "/admin", label: "Dashboard", icon: PiGridFourLight, exact: true },
  { href: "/admin/products", label: "Products", icon: PiHandbagSimpleLight },
  { href: "/admin/collections", label: "Collections", icon: PiSquaresFourLight },
  { href: "/admin/discounts", label: "Discounts", icon: PiPercentLight },
  { href: "/admin/textures", label: "Textures", icon: PiSparkleLight },
  { href: "/admin/settings", label: "Settings", icon: PiGearSixLight },
];
