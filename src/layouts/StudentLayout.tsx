import { motion } from "framer-motion";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Logo } from "@/components/brand/Logo";
import { Star } from "@/components/brand/Star";
import { Icon } from "@/components/ui/Icon";
import { useStudent } from "@/hooks/useStudent";
import { SECTIONS } from "@/utils/navigation";

/** Side menu on wide screens, bottom bar on tablets and phones */
export function StudentLayout() {
  const { pathname } = useLocation();
  const { balance } = useStudent();
  const stars = <Link to="/macera" aria-label={`Ulduzlarım: ${balance}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sunny/25 px-3 font-display text-lg font-semibold no-underline hover:bg-sunny/40"><Star size={28} />{balance}</Link>;
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto border-r-2 border-line bg-white px-4 py-5 lg:flex">
        <Link to="/" className="px-1" aria-label="Ofa Learns, başlanğıc səhifə"><Logo height={50} /></Link>
        <nav aria-label="Əsas menyu" className="grid gap-1">
          {SECTIONS.map((s) => (
            <NavLink key={s.to} to={s.to} className={({ isActive }) => `relative flex min-h-13 items-center gap-3 rounded-2xl px-4 font-extrabold no-underline ${isActive ? "text-white" : "text-soft hover:bg-panel"}`}>
              {({ isActive }) => <>
                {isActive && <motion.span layoutId="side-active" className="absolute inset-0 rounded-2xl bg-linear-to-r from-royal to-violet" />}
                <span className="relative flex items-center gap-3"><Icon name={s.icon} />{s.label}</span>
              </>}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto justify-self-start">{stars}</div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-between px-4 pt-3 sm:px-8 lg:hidden"><Link to="/" aria-label="Ofa Learns, başlanğıc səhifə"><Logo height={44} /></Link>{stars}</header>
        <motion.main key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mx-auto max-w-[1120px] px-4 pb-32 pt-4 sm:px-8 lg:pb-12 lg:pt-8">
          <Outlet />
        </motion.main>
      </div>

      <nav aria-label="Əsas menyu" className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-6 border-t-2 border-line bg-white px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden">
        {SECTIONS.map((s) => (
          <NavLink key={s.to} to={s.to} aria-label={s.label} className={({ isActive }) => `flex min-h-14 flex-col items-center justify-center rounded-2xl text-xs font-extrabold no-underline ${isActive ? "bg-royal text-white" : "text-soft"}`}>
            <Icon name={s.icon} /><span>{s.short}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
