import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";

const BASE = "inline-flex items-center justify-center gap-2 rounded-button font-extrabold no-underline transition active:translate-y-[3px] disabled:pointer-events-none disabled:opacity-50";
const LOOK = {
  primary: "bg-linear-to-b from-violet to-royal text-white shadow-[0_4px_0_var(--color-royal-deep)] hover:brightness-110 active:shadow-[0_1px_0_var(--color-royal-deep)]",
  sunny: "bg-sunny text-ink shadow-[0_4px_0_var(--color-sunny-deep)] hover:brightness-105 active:shadow-[0_1px_0_var(--color-sunny-deep)]",
  outline: "border-2 border-line bg-white text-royal hover:bg-panel",
};
const SIZE = { md: "min-h-12 px-5 py-2", lg: "min-h-15 px-7 py-3 text-lg" };

type Look = { look?: keyof typeof LOOK; size?: keyof typeof SIZE; children: ReactNode; className?: string };
const cls = ({ look = "primary", size = "md", className = "" }: Omit<Look, "children">) => `${BASE} ${LOOK[look]} ${SIZE[size]} ${className}`;

export const Button = ({ look, size, className, type = "button", ...p }: Look & ComponentProps<"button">) => (
  <button type={type} className={cls({ look, size, className })} {...p} />
);
export const ButtonLink = ({ look, size, className, to, children }: Look & { to: string }) => (
  <Link to={to} className={cls({ look, size, className })}>{children}</Link>
);
