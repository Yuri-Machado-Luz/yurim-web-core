export const NAV_ITEMS = [
  { translationKey: "about", href: "/sobre" },
  { translationKey: "projects", href: "/projetos" },
  { translationKey: "blog", href: "/blog" },
  { translationKey: "contact", href: "/contato" },
] as const;

export const NAV_ITEMS_MOBILE = NAV_ITEMS;

export const CONTEXT_NAV_ITEMS = [
  { translationKey: "home", href: "/" },
  ...NAV_ITEMS,
] as const;

export type NavTranslationKey =
  (typeof CONTEXT_NAV_ITEMS)[number]["translationKey"];
