import { useCallback, useState, type ComponentType, type ReactNode } from "react";
import { useParams } from "react-router";
import { Rocket, SCENES, type SceneName } from "@/components/brand/Elements";
import { MyOfi } from "@/components/brand/MyOfi";
import { Star } from "@/components/brand/Star";
import { MathRace } from "@/components/games/MathRace";
import { MemoryCards } from "@/components/games/MemoryCards";
import { WordHunter } from "@/components/games/WordHunter";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { GainPanel } from "@/components/ui/Rewards";
import { useStudent } from "@/hooks/useStudent";
import { finishActivity } from "@/services/student";
import type { GameId } from "@/types/student";
import { GAME_NAMES } from "@/utils/progress";
import { gameStars, REWARDED_ROUNDS, type Gain } from "@/utils/rewards";
import { NotFoundPage } from "./NotFoundPage";

const tile = "grid place-items-center rounded-2xl bg-white font-display font-semibold text-royal shadow-[0_4px_0_#d8cbea]";

type Game = { id: GameId; skill: string; scene: SceneName; rules: string[]; preview: ReactNode; Play: ComponentType<{ finish: (score: number) => void }> };
const GAMES: Game[] = [
  {
    id: "riyaziyyat", skill: "Sürətli hesablama", scene: "space", Play: MathRace,
    rules: ["Ekranda misal görünəcək.", "60 saniyə ərzində düzgün cavabları seç.", "Hər düzgün cavab raketi yuxarı qaldırır."],
    preview: <span className={`${tile} px-6 py-3 text-3xl`}>7 · 8 = ?</span>,
  },
  {
    id: "soz", skill: "Söz ehtiyatı və yazı", scene: "castle", Play: WordHunter,
    rules: ["Tapmacanı oxu.", "Qarışıq hərfləri düzgün sıra ilə seç.", "Beş söz qur və qəsri rənglə."],
    preview: <span className="flex gap-1.5">{["T", "K", "A", "İ", "B"].map((l) => <span key={l} className={`${tile} size-11 text-2xl`}>{l}</span>)}</span>,
  },
  {
    id: "yaddas", skill: "Diqqət və yaddaş", scene: "island", Play: MemoryCards,
    rules: ["Kartları iki-iki çevir.", "Bir-birinə uyğun olanları tap: misal və cavab, şəkil və söz, əks sözlər.", "Altı cütün hamısını tap."],
    preview: <span className="grid grid-cols-3 gap-2">{[<Star key="a" size={32} />, null, <Rocket key="b" size={34} />, null, <Star key="c" size={32} />, null].map((x, i) => <span key={i} className={x ? `${tile} size-13` : "size-13 rounded-2xl bg-linear-to-br from-violet to-royal shadow-[0_4px_0_var(--color-royal-deep)]"}>{x}</span>)}</span>,
  },
];

const Rules = ({ rules }: { rules: string[] }) => <ol className="grid list-decimal gap-1 pl-5 text-left text-soft marker:font-extrabold marker:text-royal">{rules.map((r) => <li key={r}>{r}</li>)}</ol>;

export function GamesPage() {
  const { summary } = useStudent();
  return (
    <div className="grid gap-6">
      <div><h1 className="page-title">Oyunlar</h1><p className="max-w-[40em] text-lg text-soft">Oyna, məşq et və ulduz qazan! Hər oyunun gündə ilk {REWARDED_ROUNDS} turu ulduz gətirir.</p></div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {GAMES.map((g) => {
          const best = summary.bestGame.get(g.id);
          return (
            <article key={g.id} className="flex flex-col overflow-hidden rounded-card bg-white shadow-soft">
              <div className="relative grid h-52 place-items-center" aria-hidden="true"><img src={SCENES[g.scene]} alt="" className="absolute inset-0 size-full object-cover" /><span className="relative">{g.preview}</span></div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="section-title">{GAME_NAMES[g.id]}</h2>
                <p className="font-bold text-royal">{g.skill}</p>
                <Rules rules={g.rules} />
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2"><ButtonLink to={`/oyunlar/${g.id}`}>Oyna<Icon name="arrow" /></ButtonLink>{best !== undefined && <span className="text-sm font-extrabold text-soft">Ən yaxşı: {best} / 20</span>}</div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function GamePage() {
  const game = GAMES.find((g) => g.id === useParams().game);
  return game ? <Shell key={game.id} game={game} /> : <NotFoundPage />;
}

function Shell({ game }: { game: Game }) {
  const { summary } = useStudent();
  const [playing, setPlaying] = useState(false);
  const [result, setResult] = useState<{ score: number; gain: Gain } | null>(null);
  const finish = useCallback((score: number) => { setResult({ score, gain: finishActivity({ kind: "game", ref: game.id, score }) }); setPlaying(false); }, [game.id]);
  const best = summary.bestGame.get(game.id) ?? 0;
  return (
    <div className="mx-auto grid max-w-[860px] gap-4">
      <ButtonLink to="/oyunlar" look="outline" className="justify-self-start"><span className="rotate-180"><Icon name="arrow" size={20} /></span>Bütün oyunlar</ButtonLink>
      <h1 className="page-title">{GAME_NAMES[game.id]}</h1>
      {playing ? <game.Play finish={finish} /> : (
        <Card className="grid justify-items-center gap-4 text-center sm:p-10">
          <MyOfi size={150} mood={result ? "wow" : "happy"} />
          {result ? <>
            <h2 className="page-title">Nəticən: {result.score} / 20</h2>
            <p className="text-lg text-soft">{result.score >= best ? "Bu, sənin ən yaxşı nəticəndir!" : `Ən yaxşı nəticən: ${best} / 20`}</p>
            <GainPanel gain={result.gain} />
            {result.gain.stars === 0 && <p className="text-soft">{gameStars(result.score) === 0 ? "Ulduz üçün ən azı 5 xal lazımdır. Bir də cəhd et!" : "Bu oyunun bugünkü ulduzlarını topladın. Sabah yeniləri olacaq!"}</p>}
          </> : <><h2 className="section-title">Necə oynanır?</h2><Rules rules={game.rules} /></>}
          <Button size="lg" onClick={() => { setPlaying(true); window.scrollTo(0, 0); }}>{result ? "Yenidən oyna" : "Başla"}</Button>
        </Card>
      )}
    </div>
  );
}
