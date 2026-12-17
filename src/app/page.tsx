import { Entry } from "@/components/entry/Entry";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { HowToEnter } from "@/components/how-to-enter/HowToEnter";
import { SoundToggle } from "@/components/sound/SoundToggle";
import { TrailerProvider } from "@/components/trailer/TrailerProvider";

export default function Home() {
  return (
    <TrailerProvider>
      <a className="skip" href="#enter">
        Skip to the entry form
      </a>
      <Hero />
      <main>
        <HowToEnter />
        <Entry />
      </main>
      <Footer />
      <SoundToggle />
    </TrailerProvider>
  );
}
