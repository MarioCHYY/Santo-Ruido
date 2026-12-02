import Hero from "@/sections/Hero";
import Showroom from "@/sections/Showroom";
import Collections from "@/sections/Collections";
import About from "@/sections/About";
import Marquee from "@/components/Marquee";

export default function Home({ onMenu, menuOpen }: { onMenu: () => void; menuOpen: boolean }) {
  return (
    <>
      <Hero onMenu={onMenu} menuOpen={menuOpen} />
      <Showroom />
      <Collections />
      <Marquee words={["Vigilia", "Santo Ruido", "Hecho en Culiacán", "Drop 01"]} />
      <About />
    </>
  );
}
