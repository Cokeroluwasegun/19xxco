import { BuildShowcase } from "@/components/sections/BuildShowcase";
import { Faq } from "@/components/sections/Faq";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { HomeHero } from "@/components/sections/HomeHero";
import { Problem } from "@/components/sections/Problem";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { Services } from "@/components/sections/Services";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <Problem />
      <Services />
      <BuildShowcase />
      <Process />
      <Proof />
      <Faq />
      <FinalCTA />
      <JsonLd data={faqSchema()} />
    </main>
  );
}
