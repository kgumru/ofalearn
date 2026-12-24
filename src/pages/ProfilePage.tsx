import { useState } from "react";
import { useNavigate } from "react-router";
import { Ofi } from "@/components/brand/Ofi";
import { AvatarPicker } from "@/components/ui/AvatarPicker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useStudent } from "@/hooks/useStudent";
import { studentService } from "@/services/student";
import type { AvatarId } from "@/types/student";

/** First meeting, and later changes to the name or picture */
export function ProfilePage() {
  const { profile } = useStudent();
  const [name, setName] = useState(profile?.name ?? "");
  const [avatar, setAvatar] = useState<AvatarId>(profile?.avatar ?? "qiz");
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  return (
    <Card className="mx-auto max-w-[680px]">
      <form
        noValidate className="grid gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) { setError(true); return; }
          studentService.saveProfile({ name: name.trim(), avatar, grade: 3 });
          navigate("/ev");
        }}
      >
        <div className="flex items-center gap-4">
          <Ofi size={110} />
          <div><h1 className="page-title">{profile ? "Profilim" : "Gəl tanış olaq!"}</h1><p className="text-lg text-soft">{profile ? "Adını və ya şəklini dəyişə bilərsən." : "Mən Ofiyəm. Bəs sənin adın nədir?"}</p></div>
        </div>
        <div className="grid gap-2">
          <label htmlFor="name" className="font-extrabold">Adın</label>
          <input id="name" value={name} maxLength={20} autoComplete="off" onChange={(e) => { setName(e.target.value); setError(false); }} aria-invalid={error} aria-describedby={error ? "name-error" : "name-note"} className="min-h-14 w-full min-w-0 rounded-button border-2 border-line bg-white px-5 text-xl font-bold" />
          {error ? <p id="name-error" className="font-bold text-bubble-deep">Əvvəlcə adını yaz.</p> : <p id="name-note" className="text-sm text-soft">Yalnız adını yaz, soyad lazım deyil. O, ancaq bu cihazda qalır.</p>}
        </div>
        <AvatarPicker legend="Şəklini seç" value={avatar} onChange={setAvatar} />
        <p className="text-soft">Sinif: <strong className="text-ink">3-cü sinif</strong>. Digər siniflər tezliklə əlavə olunacaq.</p>
        <Button type="submit" size="lg">{profile ? "Yadda saxla" : "Başlayaq!"}</Button>
      </form>
    </Card>
  );
}
