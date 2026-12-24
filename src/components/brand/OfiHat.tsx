const STAR = "M50 9c3 0 5 2 6.5 5l9 18 20 3c7 1 9.5 8 4.5 13L75.5 62l3.5 20c1 7-5 11-11 8L50 80.5 32 90c-6 3-12-1-11-8l3.5-20L10 48c-5-5-2.5-12 4.500-13l20-3 9-18C45 11 47 9 50 9Z";

/** Hats sit on top of Ofi's head, in Ofi's own drawing coordinates */
export function OfiHat({ id }: { id: string }) {
  switch (id) {
    case "bayram": return <g><path d="M84 42 120-22l36 64Z" fill="#ec4899" stroke="#b01f68" strokeWidth="2" strokeLinejoin="round" /><path d="M97 19q23 10 46 0M108 0q12 5 24 0" fill="none" stroke="#fbbf24" strokeWidth="6" /><ellipse cx="120" cy="42" rx="38" ry="7" fill="#fbbf24" /><circle cx="120" cy="-22" r="8" fill="#3b82f6" /></g>;
    case "kepka": return <g><path d="M76 46c0-28 18-42 44-42s44 14 44 42Z" fill="#7c3aed" /><path d="M150 36h44c10 0 10 12 0 12h-52Z" fill="#43148f" /><g transform="translate(106 10) scale(.3)"><path d={STAR} fill="#fbbf24" /></g></g>;
    case "alim": return <g><path d="M84 26v18q36 13 72 0V26Z" fill="#2b0f6b" /><path d="M120-6 184 18 120 40 56 18Z" fill="#43148f" stroke="#2b0f6b" strokeWidth="2" strokeLinejoin="round" /><path d="M120 17l50 6v22" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" /><circle cx="170" cy="48" r="6" fill="#fbbf24" /></g>;
    case "tac": return <g><path d="M82 46 74 2l25 20 21-32 21 32 25-20-8 44Z" fill="#fbbf24" stroke="#d9930a" strokeWidth="3" strokeLinejoin="round" /><circle cx="120" cy="30" r="6" fill="#ec4899" /><circle cx="97" cy="33" r="5" fill="#3b82f6" /><circle cx="143" cy="33" r="5" fill="#3b82f6" /></g>;
    default: return null;
  }
}
