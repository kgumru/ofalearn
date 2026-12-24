import { Ofi } from "@/components/brand/Ofi";
import { ButtonLink } from "@/components/ui/Button";

export const NotFoundPage = () => (
  <section className="grid justify-items-center gap-4 px-4 py-10 text-center">
    <Ofi mood="think" />
    <h1 className="page-title">Bu səhifəni tapa bilmədim</h1>
    <p className="text-lg text-soft">Yəqin yolu səhv saldıq. Gəl geri qayıdaq.</p>
    <ButtonLink to="/">Başlanğıca qayıt</ButtonLink>
  </section>
);
