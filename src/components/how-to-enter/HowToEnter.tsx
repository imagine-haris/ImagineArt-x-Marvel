import { Picture } from "@/components/ui/Picture";
import { site } from "@/config/site";
import styles from "./HowToEnter.module.css";

const steps = [
  {
    title: "Pick your best work",
    text: <>An image, a video, a design. Anything you&apos;ve made on ImagineArt.</>,
    image: "/assets/panel-blue",
    alt: "Mister Fantastic and the Thing",
    focus: "50% 12%",
  },
  {
    title: "Post it and tag us",
    text: (
      <>
        Share it publicly and tag <a href={site.links.x}>@Imagineart_x</a> on X,{" "}
        <a href={site.links.instagram}>@imagineartofficial</a> on Instagram, or <a href={site.links.linkedIn}>ImagineArt</a> on
        LinkedIn.
      </>
    ),
    image: "/assets/panel-gold",
    alt: "Captain America charging forward, with Black Widow behind him",
    focus: "50% 20%",
  },
  {
    title: "Send us the links",
    text: <>Your post, a public Google Drive link to your best assets, and your ImagineArt email.</>,
    image: "/assets/panel-red",
    alt: "Cyclops firing his optic blast, with Beast behind him",
    focus: "50% 25%",
  },
];

export function HowToEnter() {
  return (
    <section className={styles.section}>
      <h2>How to enter</h2>
      <ol className={styles.panels}>
        {steps.map((step) => (
          <li key={step.title}>
            <Picture
              name={step.image}
              widths={[680, 1120]}
              sizes="(max-width:820px) 100vw, 42vw"
              alt={step.alt}
              loading="lazy"
              style={{ objectPosition: step.focus }}
            />
            <div className={styles.caption}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
