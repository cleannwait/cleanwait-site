import { Concept } from "@/components/Concept";
import { Contact } from "@/components/Contact";
import { Galerij } from "@/components/Galerij";
import { Hero } from "@/components/Hero";
import { Pakketten } from "@/components/Pakketten";
import { VoorNa } from "@/components/VoorNa";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Concept />
      <Pakketten />
      <VoorNa />
      <Galerij />
      <Contact />
    </>
  );
}
