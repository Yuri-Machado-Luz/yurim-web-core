import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function capitalize(str: string) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Largura única do container; o respiro lateral vem dos tokens
// --container-x-* (ver MainSurface, Navbar e Footer).
export const breakPoints: string = "max-w-[var(--container-max)]";

export const containerPadding: string =
  "px-[var(--container-x-base)] sm:px-[var(--container-x-sm)] md:px-[var(--container-x-md)]";
