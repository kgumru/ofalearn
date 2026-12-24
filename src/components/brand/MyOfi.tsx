import { useStudent } from "@/hooks/useStudent";
import { Ofi, type OfiMood } from "./Ofi";

/** Ofi dressed the way this child chose */
export function MyOfi(props: { size?: number; mood?: OfiMood; className?: string }) {
  const { look } = useStudent();
  return <Ofi {...props} color={look.color} hat={look.hat} />;
}
