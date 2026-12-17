/** Everything you are likely to change lives here. */
export const site = {
  /** Text on the browser tab. */
  title: "ImagineArt X Marvel",
  description:
    "Post the best thing you've made on ImagineArt, tag us and send your links. The five best entries each win a free ticket to Avengers: Doomsday.",

  /** Background track. Replace the file with a licensed one to change the music, or set to "" to remove it. */
  music: "/assets/theme.m4a",

  /** Marvel Entertainment's official final trailer on YouTube. */
  trailerId: "Wb8Tq_HD4E8",

  form: {
    tallyId: "Dq15Pp",
    /** Set to false to close entries on the page. */
    live: true,
    /** For example: "Entries close Sunday, December 20 at 11:59 pm PT." */
    deadline: "",
  },

  links: {
    imagineArt: "https://www.imagine.art/home",
    x: "https://x.com/Imagineart_x",
    instagram: "https://www.instagram.com/imagineartofficial",
    linkedIn: "https://www.linkedin.com/company/imagineartai",
  },
} satisfies SiteConfig;

type SiteConfig = {
  title: string;
  description: string;
  music: string;
  trailerId: string;
  form: { tallyId: string; live: boolean; deadline: string };
  links: Record<string, string>;
};
