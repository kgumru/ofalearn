import castle from "@/assets/scenes/castle.jpg";
import girl from "@/assets/scenes/girl.jpg";
import ofi from "@/assets/scenes/ofi.jpg";
import { Rocket, Trophy } from "@/components/brand/Elements";
import { Star } from "@/components/brand/Star";
import type { AvatarId } from "@/types/student";

export const AVATAR_NAMES: Record<AvatarId, string> = { qiz: "Xəyalpərəst qız", ofi: "Ofi", ulduz: "Ulduz", raket: "Raket", kubok: "Kubok", qesr: "Qəsr" };
const PICTURES: Partial<Record<AvatarId, string>> = { qiz: girl, ofi, qesr: castle };

export function Avatar({ id, size = 56 }: { id: AvatarId; size?: number }) {
  const picture = PICTURES[id];
  const art = size * 0.72;
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full border-3 border-white bg-linear-to-br from-[#ddd0fb] to-[#bfdbfe] shadow-soft" style={{ width: size, height: size }} aria-hidden="true">
      {picture ? <img src={picture} alt="" className="size-full object-cover" /> : id === "ulduz" ? <Star size={art} face /> : id === "raket" ? <Rocket size={art} /> : <Trophy size={art} />}
    </span>
  );
}
