import { useMemo } from "react";
import { Deploy } from "./components/Deploy";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HowItShips } from "./components/HowItShips";
import { Hub } from "./components/Hub";
import { Intro } from "./components/Intro";
import { Projects } from "./components/Projects";
import { WhoStops } from "./components/WhoStops";
import { rulesFrom, useHub } from "./data/useHub";
import { useReveal } from "./useReveal";

export default function App() {
  const hub = useHub();
  const rules = useMemo(() => rulesFrom(hub), [hub]);
  useReveal();

  return (
    <>
      <Hero />
      <main>
        <Intro />
        <Projects catalog={hub.catalog} />
        <WhoStops bots={rules} />
        <Hub hub={hub} />
        <HowItShips />
        <Deploy />
      </main>
      <Footer />
    </>
  );
}
