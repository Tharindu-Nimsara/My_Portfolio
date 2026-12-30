import Image from "next/image";
import portrait from "../../public/images/tharindu.webp";

// An emerald-cut gem: three nested octagons joined into facets.
type Pt = [number, number];
const octagon = (inset: number, cut: number): Pt[] => {
  const [l, t, r, b] = [inset, inset, 400 - inset, 460 - inset];
  return [
    [l + cut, t], [r - cut, t], [r, t + cut], [r, b - cut],
    [r - cut, b], [l + cut, b], [l, b - cut], [l, t + cut],
  ];
};
const outer = octagon(0, 92);
const middle = octagon(30, 76);
const table = octagon(62, 60);
const points = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");
const ring = (a: Pt[], b: Pt[]) =>
  a.map((p, i) => points([p, a[(i + 1) % 8], b[(i + 1) % 8], b[i]]));

const outerShades = ["#5d85f2", "#3a63dc", "#1b45c4", "#12349f", "#0c2a86", "#143aad", "#2b55d3", "#7c9ef8"];
const innerShades = ["#2b55d3", "#6f93f6", "#3a63dc", "#1b45c4", "#143aad", "#0c2a86", "#1b45c4", "#4a74e8"];

export function Portrait() {
  return (
    <div className="relative mx-auto aspect-[400/460] w-full max-w-[19rem] sm:max-w-[25rem]">
      <svg viewBox="0 0 400 460" aria-hidden="true" className="absolute inset-0 size-full">
        {ring(outer, middle).map((p, i) => (
          <polygon key={p} points={p} fill={outerShades[i]} className="facet" style={{ animationDelay: `${i * 70}ms` }} />
        ))}
        {ring(middle, table).map((p, i) => (
          <polygon key={p} points={p} fill={innerShades[i]} className="facet" style={{ animationDelay: `${200 + i * 70}ms` }} />
        ))}
        <polygon points={points(table)} fill="#ffc4b5" />
      </svg>
      <div
        className="absolute inset-0"
        style={{ clipPath: "polygon(23% 0, 77% 0, 100% 20%, 100% 80%, 77% 100%, 23% 100%, 0 80%, 0 20%)" }}
      >
        <Image
          src={portrait}
          alt="Tharindu Nimsara Waidyathilake wearing a dark suit and tie"
          sizes="(min-width: 640px) 400px, 304px"
          preload
          className="absolute bottom-0 left-1/2 w-[94%] max-w-none -translate-x-1/2"
        />
      </div>
    </div>
  );
}
