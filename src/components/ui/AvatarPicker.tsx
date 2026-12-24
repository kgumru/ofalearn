import { AVATARS, type AvatarId } from "@/types/student";
import { Avatar, AVATAR_NAMES } from "./Avatar";

export const AvatarPicker = ({ legend, value, onChange }: { legend: string; value: AvatarId; onChange: (a: AvatarId) => void }) => (
  <fieldset>
    <legend className="mb-3 font-extrabold">{legend}</legend>
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {AVATARS.map((a) => (
        <label key={a} className="grid cursor-pointer justify-items-center rounded-3xl border-3 border-transparent p-1.5 has-checked:border-royal has-checked:bg-panel has-focus-visible:outline-3 has-focus-visible:outline-sky">
          <input type="radio" name="avatar" className="sr-only" checked={value === a} onChange={() => onChange(a)} aria-label={AVATAR_NAMES[a]} />
          <Avatar id={a} size={76} />
        </label>
      ))}
    </div>
  </fieldset>
);
