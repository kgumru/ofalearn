import { Link, Outlet } from "react-router";
import { Waves } from "@/components/brand/Elements";
import { Logo } from "@/components/brand/Logo";
import { Star } from "@/components/brand/Star";
import { ButtonLink } from "@/components/ui/Button";

export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between gap-3 px-4 py-3 sm:px-10">
        <Link to="/" className="max-[359px]:[zoom:.8]" aria-label="Ofa Learns, başlanğıc səhifə"><Logo height={48} /></Link>
        <ButtonLink to="/ev" look="outline">Bölmələr</ButtonLink>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="mt-12">
        <Waves />
        <div className="-mt-px flex flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-royal px-4 pb-7 text-center text-white sm:justify-between sm:px-10">
          <Logo height={42} dark icon={false} />
          <p className="flex items-center gap-2 font-display text-lg font-medium">Kiçik addımlar, böyük nailiyyətlər! <Star size={30} /></p>
        </div>
      </footer>
    </div>
  );
}
