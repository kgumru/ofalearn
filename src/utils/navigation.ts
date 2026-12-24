import type { IconName } from "@/components/ui/Icon";

export type Section = { to: string; icon: IconName; label: string; short: string };

/** Student menu, used by the side menu and the phone bar */
export const SECTIONS: Section[] = [
  { to: "/ev", icon: "home", label: "Ana səhifə", short: "Əsas" },
  { to: "/sinif", icon: "book", label: "Mənim sinfim", short: "Sinfim" },
  { to: "/ofi", icon: "chat", label: "Ofi ilə Tap!", short: "Ofi" },
  { to: "/oyunlar", icon: "game", label: "Oyunlar", short: "Oyunlar" },
  { to: "/macera", icon: "map", label: "Mənim macəram", short: "Macəra" },
  { to: "/neticeler", icon: "chart", label: "Nəticələrim", short: "Nəticə" },
];
