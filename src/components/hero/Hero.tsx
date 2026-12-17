import Image from "next/image";
import { site } from "@/config/site";
import { Picture } from "@/components/ui/Picture";
import { TrailerButton } from "@/components/trailer/TrailerButton";
import { Backdrop } from "./Backdrop";
import { HeadlineLightning } from "./HeadlineLightning";
import { Shards } from "./Shards";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <Backdrop />
      <Shards />
      <div className={styles.flash} aria-hidden="true" />

      <div className={styles.pitch}>
        <div className={styles.logos}>
          <Image src="/assets/marvel-logo.png" alt="Marvel" width={354} height={142} unoptimized priority />
          <span aria-hidden="true">×</span>
          <a href={site.links.imagineArt}>
            <Image src="/assets/imagineart-logo.svg" alt="ImagineArt" width={297} height={57} unoptimized priority />
          </a>
        </div>
        <h1 className={styles.headline}>
          <span>Free tickets to Avengers: </span>
          <b data-hero="word">Doomsday</b>
        </h1>
        <p>Show us the best thing you&apos;ve made on ImagineArt. The five best entries each win a free ticket.</p>
        <div className={styles.actions}>
          <a className={styles.button} href="#enter">
            Enter for a ticket
          </a>
          <TrailerButton className={styles.ghost}>Watch the trailer</TrailerButton>
        </div>
      </div>

      <HeadlineLightning />
      <div className={styles.poster}>
        <Picture
          name="/assets/poster"
          widths={[820, 1400]}
          sizes="(max-width:680px) 100vw, 44vw"
          width={1400}
          height={1910}
          fetchPriority="high"
          data-hero="poster"
          alt="Avengers: Doomsday comic poster. Doctor Doom looms over the Fantastic Four, the X-Men and the Avengers around the Avengers emblem."
        />
      </div>
    </section>
  );
}
