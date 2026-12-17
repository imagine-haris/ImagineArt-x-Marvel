# ImagineArt x Marvel: free tickets to Avengers: Doomsday

A one-page giveaway site built with Next.js (App Router), React and TypeScript.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For the live version, run `npm run build` and `npm start`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/config/site.ts` | Settings you are likely to change: music, trailer, entry form, closing date, social links |
| `src/app` | Page, layout, fonts and global styles |
| `src/components/hero` | First screen: poster, headline, moving backdrop, 3D shards, headline lightning |
| `src/components/how-to-enter` | The three comic panels |
| `src/components/entry` | Doom's mask, the green lightning and the Tally entry form |
| `src/components/trailer` | Trailer window |
| `src/components/sound` | Music on/off button |
| `src/lib` | Shared lightning, music and motion code |
| `public/assets` | Images, video and music |

## Publishing

The page is fully static, so it runs on Vercel or any host that supports Next.js. Set `NEXT_PUBLIC_SITE_URL` to the public address so link previews show the poster.

Chrome's phone preview can squeeze the entry form into a narrow column, because it shrinks embedded pages on high-density screen presets. Real phones are not affected.

## Credits

Avengers: Doomsday, its characters, the poster art and the Marvel logo belong to Marvel. The backdrop and music were made with ImagineArt.
