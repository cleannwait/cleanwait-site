import { Concept } from "@/components/Concept";
import { Contact } from "@/components/Contact";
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
      <Contact />
    </>
  );
}
