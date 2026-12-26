import { Link } from "react-router";
import hero from "@/assets/scenes/hero.jpg";
import { SCENES } from "@/components/brand/Elements";
import { Ofi } from "@/components/brand/Ofi";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SubjectIcon } from "@/components/ui/SubjectIcon";
import { lessonCount, SUBJECTS } from "@/content/grade-3";

const VALUES: { icon: IconName; name: string; text: string; look: string }[] = [
  { icon: "heart", name: "Qayğı", text: "Səhv etmək olar, birlikdə düzəldərik.", look: "bg-bubble/15 text-bubble-deep" },
  { icon: "bulb", name: "Maraq", text: "Hər cavab yeni sual açır.", look: "bg-sunny/30 text-[#7a4b00]" },
  { icon: "trophy", name: "Uğur", text: "Kiçik addımlar böyük nailiyyətə aparır.", look: "bg-sky/15 text-sky-deep" },
  { icon: "shield", name: "Təhlükəsizlik", text: "Reklam yoxdur, məlumat cihazda qalır.", look: "bg-fresh/15 text-fresh-deep" },
  { icon: "smile", name: "Sevinc", text: "Öyrənmək əyləncəlidir!", look: "bg-royal/12 text-royal" },
];

const PLAY = [
  { scene: "space", title: "Oyunlar", text: "Riyaziyyat yarışı, Söz ovçusu və Yaddaş kartları ilə əylənərək məşq et.", to: "/oyunlar", action: "Oyunlara keç" },
  { scene: "castle", title: "Mənim macəram", text: "Ulduz və nişan qazan, yeni diyarlar aç, Ofini bəzə.", to: "/macera", action: "Macəraya bax" },
] as const;

export function HomePage() {
  return (
    <div className="mx-auto grid max-w-[1240px] gap-16 px-4 sm:gap-20 sm:px-10">
      <section className="overflow-hidden rounded-[2.2rem] bg-white shadow-soft">
        <img src={hero} width={1584} height={612} alt="Əlini çənəsinə söykəyib xəyal quran qız və robot Ofi açıq kitabın başında, arxada qəsr" className="h-56 w-full object-cover object-[center_20%] sm:h-auto" />
        <div className="grid justify-items-center gap-5 px-5 py-8 text-center sm:px-10 sm:py-10">
          <h1 className="max-w-[18em] text-[clamp(2rem,1.3rem+3vw,3.4rem)]">Öyrən, kəşf{"\u00a0"}et, parlaq gələcəyə addımla!</h1>
          <p className="max-w-[36em] text-lg text-soft">Ofa Learns uşaqlar üçün ağıllı, maraqlı və təhlükəsiz təhsil dünyasıdır.</p>
          <ButtonLink to="/ev" look="sunny" size="lg">Macəraya başla <Icon name="arrow" /></ButtonLink>
        </div>
      </section>

      <section>
        <h2 className="page-title mb-2">Doqquz fənn, bir macəra</h2>
        <p className="mb-6 text-lg text-soft">3-cü sinif üçün {lessonCount()} dərs: izah, tapşırıqlar və test.</p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {SUBJECTS.map((s) => (
            <Link key={s.id} to={`/sinif/${s.id}`} className="grid content-start justify-items-center gap-2 rounded-card bg-white p-5 text-center no-underline shadow-soft transition hover:-translate-y-1">
              <SubjectIcon id={s.id} size={76} /><span className="font-display text-lg font-medium leading-tight">{s.name}</span><span className="text-sm text-soft">{s.about}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-6 rounded-[2.2rem] bg-linear-to-br from-royal to-violet p-6 text-white sm:p-10 md:grid-cols-[auto_1fr]">
        <Ofi size={230} className="mx-auto" />
        <div className="grid justify-items-start gap-4">
          <h2 className="page-title">Ofi ilə tanış ol</h2>
          <p className="max-w-[34em] text-lg">Ofi cavabı hazır vermir. O, sual verir, ipucu göstərir və səhvin haradan gəldiyini izah edir ki, cavabı özün tapasan.</p>
          <div className="grid w-full max-w-[460px] gap-2">
            <p className="justify-self-end rounded-3xl rounded-br-md bg-white/20 px-4 py-2">6 · 7 misalını necə tapım?</p>
            <p className="justify-self-start rounded-3xl rounded-bl-md bg-white px-4 py-2 text-ink">Gəl 7-ni 5 və 2 kimi iki hissəyə ayıraq. 6 · 5 neçə edir?</p>
          </div>
          <ButtonLink to="/ofi" look="sunny">Nümunə söhbətə bax<Icon name="arrow" /></ButtonLink>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {PLAY.map((x) => (
          <article key={x.to} className="overflow-hidden rounded-card bg-white shadow-soft">
            <img src={SCENES[x.scene]} alt="" className="h-64 w-full object-cover object-[center_18%]" />
            <div className="grid justify-items-start gap-3 p-6"><h2 className="section-title">{x.title}</h2><p className="text-soft">{x.text}</p><ButtonLink to={x.to} look="outline">{x.action}</ButtonLink></div>
          </article>
        ))}
      </section>

      <section>
        <h2 className="page-title mb-6">Bizim üçün vacib olanlar</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((v) => <li key={v.name} className="flex items-center gap-4 lg:flex-col lg:items-start"><span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${v.look}`}><Icon name={v.icon} size={30} /></span><span><strong className="block font-display text-xl font-medium">{v.name}</strong><span className="text-soft">{v.text}</span></span></li>)}
        </ul>
      </section>
    </div>
  );
}
