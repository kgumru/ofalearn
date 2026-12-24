import { SCENES } from "@/components/brand/Elements";
import { Ofi } from "@/components/brand/Ofi";
import { Star } from "@/components/brand/Star";
import { Button } from "@/components/ui/Button";
import { Card, Chip, ProgressBar } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { BadgeMedal } from "@/components/ui/Rewards";
import { useStudent } from "@/hooks/useStudent";
import { studentService } from "@/services/student";
import { BADGES, ITEMS, owns, PLACES } from "@/utils/rewards";

export function AdventurePage() {
  const { summary, level, balance, owned, look } = useStudent();
  const earned = BADGES.filter((b) => b.test(summary)).length;
  return (
    <div className="grid gap-8">
      <section className="grid items-center gap-5 rounded-card bg-linear-to-r from-royal to-violet p-6 text-white sm:grid-cols-[auto_1fr] sm:p-8">
        <Ofi size={170} color={look.color} hat={look.hat} className="mx-auto" />
        <div className="grid gap-3">
          <h1 className="page-title">Mənim macəram</h1>
          <p className="font-display text-xl font-medium">Səviyyə {level.level}: {level.title}</p>
          <ProgressBar value={(level.into / level.need) * 100} label="Növbəti səviyyəyə qədər" />
          <p>Növbəti səviyyəyə {level.need - level.into} ulduz qalıb.</p>
          <p className="flex items-center gap-2 font-extrabold"><Star size={30} />Xərcləmək üçün {balance} ulduzun var</p>
        </div>
      </section>

      <section>
        <h2 className="section-title">Diyarlar</h2>
        <p className="mb-4 text-soft">Açdığın diyarı seç, ana səhifəni bəzəsin.</p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {PLACES.map((p) => {
            const open = level.level >= p.level, on = look.place === p.id;
            return (
              <article key={p.id} className="flex flex-col overflow-hidden rounded-card bg-white shadow-soft">
                <img src={SCENES[p.scene]} alt="" className={`h-36 w-full object-cover sm:h-44 ${open ? "" : "opacity-45 grayscale"}`} />
                <div className="flex flex-1 flex-col items-start gap-3 p-4"><h3 className="text-lg">{p.name}</h3><div className="mt-auto">{!open ? <Chip><Icon name="lock" size={18} />{p.level}-{ORDINAL[p.level]} səviyyədə</Chip> : on ? <Chip tone="fresh"><Icon name="check" size={18} />Seçilib</Chip> : <Button look="outline" aria-label={`${p.name}: seç`} onClick={() => studentService.wear({ place: p.id })}>Seç</Button>}</div></div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="section-title">Ofini bəzə</h2>
        <p className="mb-4 text-soft">Ulduz xərcləsən də, səviyyən azalmır.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {ITEMS.map((item) => {
            const mine = owns(owned, item.id), on = look[item.kind] === item.id;
            return (
              <article key={item.id} className="grid justify-items-center gap-2 rounded-card bg-white p-3 text-center shadow-soft">
                <Ofi size={104} still color={item.kind === "color" ? item.id : look.color} hat={item.kind === "hat" ? item.id : "yox"} className="mt-3" />
                <h3 className="text-base font-medium">{item.name}</h3>
                {on ? <span className="grid min-h-12 place-items-center"><Chip tone="fresh"><Icon name="check" size={18} />Geyinib</Chip></span>
                  : mine ? <Button look="outline" aria-label={`${item.name}: geyindir`} onClick={() => studentService.wear({ [item.kind]: item.id })}>Geyindir</Button>
                  : <Button look="sunny" disabled={balance < item.price} aria-label={`${item.name}: ${item.price} ulduza al`} onClick={() => studentService.buy(item.id)}><Star size={22} />{item.price}</Button>}
              </article>
            );
          })}
        </div>
      </section>

      <Card>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2"><h2 className="section-title">Nişanlarım</h2><Chip>{earned} / {BADGES.length}</Chip></div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {BADGES.map((b) => { const got = b.test(summary); return <li key={b.id} className="grid content-start justify-items-center gap-1.5 text-center"><BadgeMedal icon={b.icon} off={!got} /><strong className="font-display font-medium">{b.name}</strong><span className="text-sm text-soft">{got ? "Qazanılıb!" : b.how}</span></li>; })}
        </ul>
      </Card>
    </div>
  );
}

const ORDINAL: Record<number, string> = { 1: "ci", 2: "ci", 4: "cü", 6: "cı" };
