import { useState } from "react";
import { Rocket, SCENES, Trophy, type SceneName } from "@/components/brand/Elements";
import { Logo, LogoIcon } from "@/components/brand/Logo";
import { Ofi, type OfiMood } from "@/components/brand/Ofi";
import { Star } from "@/components/brand/Star";
import { Button } from "@/components/ui/Button";
import { Card, Chip, ProgressBar } from "@/components/ui/Card";

const COLORS = [["Kral bənövşəyisi", "#5B21B6"], ["Səma mavisi", "#3B82F6"], ["Günəş sarısı", "#FBBF24"], ["Şən çəhrayı", "#EC4899"], ["Təzə yaşıl", "#10B981"], ["Yumşaq krem", "#FFF9F2"]];
const MOODS: [OfiMood, string][] = [["happy", "Sevincli"], ["kind", "Mehriban"], ["think", "Düşüncəli"], ["wow", "Heyran"]];

/** Living style guide: every shared part of the design system on one page */
export function DesignPage() {
  const [stars, setStars] = useState(2);
  return (
    <div className="mx-auto grid max-w-[1120px] gap-6 px-4 sm:px-8">
      <h1 className="page-title">Dizayn sistemi</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card tone="panel" className="grid gap-5"><h2 className="section-title">Loqo</h2><div className="flex flex-wrap items-center gap-6"><Logo height={64} /><LogoIcon size={84} /></div><div className="flex flex-wrap gap-4"><span className="rounded-3xl bg-royal px-6 py-4"><Logo height={58} dark icon={false} /></span><span className="rounded-3xl bg-royal p-4"><LogoIcon size={58} light /></span></div></Card>
        <Card tone="panel" className="grid content-start gap-5"><h2 className="section-title">Rənglər</h2><ul className="grid grid-cols-3 gap-4">{COLORS.map(([n, c]) => <li key={c} className="grid justify-items-center text-center text-sm font-bold"><span className="mb-1.5 size-16 rounded-full border-2 border-white" style={{ background: c }} />{n}<span className="font-normal text-soft">{c}</span></li>)}</ul></Card>
        <Card tone="panel" className="grid content-start gap-3"><h2 className="section-title">Şriftlər</h2><p className="font-display text-3xl font-semibold">Fredoka: Şəkər, dağ, İlğım, Əjdaha</p><p className="text-xl">Nunito: Çiçək, üzüm, öyrənmək, ağıl</p><p className="note text-xl">Comic Neue: Hər gün bir az öyrən!</p></Card>
        <Card tone="panel" className="grid content-start gap-4"><h2 className="section-title">Düymələr və nişanlar</h2>
          <div className="flex flex-wrap gap-3"><Button onClick={() => setStars((s) => Math.min(5, s + 1))}>Ulduz əlavə et</Button><Button look="sunny" onClick={() => setStars(0)}>Sıfırla</Button><Button look="outline" onClick={() => setStars((s) => Math.max(0, s - 1))}>Birini götür</Button></div>
          <div className="flex" role="img" aria-label={`5 ulduzdan ${stars}`}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={44} off={i > stars} />)}</div>
          <ProgressBar value={stars * 20} label="Ulduzlar" />
          <div className="flex flex-wrap gap-2"><Chip>Riyaziyyat</Chip><Chip tone="sky">İngilis dili</Chip><Chip tone="sunny">Yeni</Chip><Chip tone="bubble">Oyun</Chip><Chip tone="fresh">Hazırdır</Chip></div></Card>
      </div>
      <Card className="grid gap-4"><h2 className="section-title">Ofi</h2><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{MOODS.map(([m, n]) => <figure key={m} className="grid justify-items-center"><Ofi size={170} mood={m} /><figcaption className="note text-royal">{n}</figcaption></figure>)}</div></Card>
      <Card tone="panel" className="grid gap-4"><h2 className="section-title">Əsas elementlər və səhnələr</h2><div className="flex flex-wrap items-center gap-8"><Star size={110} face /><Rocket size={110} /><Trophy size={110} /></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{(Object.keys(SCENES) as SceneName[]).map((s) => <img key={s} src={SCENES[s]} alt="" className="aspect-square w-full rounded-3xl object-cover" />)}</div></Card>
    </div>
  );
}
