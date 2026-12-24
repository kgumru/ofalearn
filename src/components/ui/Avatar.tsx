import astronaut from "@/assets/avatars/astronavt.svg";
import champion from "@/assets/avatars/cempion.svg";
import explorer from "@/assets/avatars/kesfiyyatci.svg";
import reader from "@/assets/avatars/kitabsever.svg";
import magician from "@/assets/avatars/sehrbaz.svg";
import dreamer from "@/assets/avatars/xeyalperest.svg";
import castle from "@/assets/scenes/castle.jpg";
import girl from "@/assets/scenes/girl.jpg";
import ofi from "@/assets/scenes/ofi.jpg";
import { Rocket, Trophy } from "@/components/brand/Elements";
import { Star } from "@/components/brand/Star";
import type { AvatarId } from "@/types/student";

export const AVATAR_NAMES: Record<AvatarId, string> = {
  qiz: "Qız", ofi: "Ofi", ulduz: "Ulduz", raket: "Raket", kubok: "Kubok", qesr: "Qəsr",
  kesfiyyatci: "Kəşfiyyatçı", xeyalperest: "Xəyalpərəst", astronavt: "Astronavt", kitabsever: "Kitabsevər", cempion: "Çempion", sehrbaz: "Sehrbaz",
};
const PICTURES: Partial<Record<AvatarId, string>> = {
  qiz: girl, ofi, qesr: castle,
  kesfiyyatci: explorer, xeyalperest: dreamer, astronavt: astronaut, kitabsever: reader, cempion: champion, sehrbaz: magician,
};

export function Avatar({ id, size = 56 }: { id: AvatarId; size?: number }) {
  const picture = PICTURES[id];
  const art = size * 0.72;
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full border-3 border-white bg-linear-to-br from-[#ddd0fb] to-[#bfdbfe] shadow-soft" style={{ width: size, height: size }} aria-hidden="true">
      {picture ? <img src={picture} alt="" className="size-full object-cover" /> : id === "ulduz" ? <Star size={art} face /> : id === "raket" ? <Rocket size={art} /> : <Trophy size={art} />}
    </span>
  );
}
