import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { canPlay, playTune } from "@/utils/tune";

/** Button that plays a short tune; pressing it again stops the sound */
export function Listen({ tune }: { tune: string }) {
  const [on, setOn] = useState(false);
  const stop = useRef(() => {});
  useEffect(() => () => stop.current(), []);
  if (!canPlay) return null;
  return (
    <Button look="outline" className="justify-self-start" onClick={() => { if (on) { stop.current(); return; } setOn(true); stop.current = playTune(tune, () => setOn(false)); }}>
      <Icon name={on ? "close" : "sound"} />{on ? "Dayandır" : "Dinlə"}
    </Button>
  );
}

const BARS = [
  ["do", "c", "bg-[#dc2626]"], ["re", "d", "bg-[#c2410c]"], ["mi", "e", "bg-[#a16207]"], ["fa", "f", "bg-[#15803d]"],
  ["sol", "g", "bg-[#0369a1]"], ["lya", "a", "bg-[#1d4ed8]"], ["si", "b", "bg-[#6d28d9]"], ["do", "c5", "bg-[#dc2626]"],
];

/** Metallophone the child can play */
export function Metallophone() {
  if (!canPlay) return null;
  return (
    <div role="group" aria-label="Metallofon" className="flex h-44 items-center gap-1 rounded-3xl bg-panel p-3 sm:gap-2 sm:p-4">
      {BARS.map(([name, note, color], i) => (
        <button key={note} type="button" aria-label={i === 7 ? "yuxarı do" : name} onClick={() => playTune(`metal 60: ${note}`)} style={{ height: `${100 - i * 5}%` }}
          className={`min-w-0 flex-1 touch-manipulation rounded-xl font-display text-base font-semibold text-white shadow-soft transition-transform active:scale-95 sm:text-xl ${color}`}>{name}</button>
      ))}
    </div>
  );
}
