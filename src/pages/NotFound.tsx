import { Link } from "react-router-dom";
import { Letters } from "@/components/Reveal";

export default function NotFound() {
  return (
    <div className="gx grid min-h-[80svh] content-center justify-items-start gap-6 bg-bone pt-[76px] text-ink">
      <p className="micro text-smoke">Error 404</p>
      <h1 className="gothic text-[clamp(84px,16vw,260px)] leading-[0.8] text-blood">
        <Letters text="Silencio" />
      </h1>
      <p className="max-w-[40ch] text-[16px]">Aquí no hay nada. Puede que la pieza se haya acabado: las tiradas no se repiten.</p>
      <Link to="/catalogo" className="micro bg-ink px-5 py-3 text-bone hover:bg-blood">Ir al catálogo →</Link>
    </div>
  );
}
