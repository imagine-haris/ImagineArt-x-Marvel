# ImagineArt x Marvel: free tickets to Avengers: Doomsday

A one-page static site. There is no build step: open a local server in this folder or host the folder as it is.

```bash
python3 -m http.server 4173
```

Opening `index.html` directly as a file also works, but the trailer button then opens YouTube in a new tab, because YouTube does not play inside pages without a web address.

## Settings

Edit the `CONFIG` block near the bottom of `index.html`:

| Setting | What it does |
| --- | --- |
| `music` | Background track. Replace with a licensed file to change the music, or set to `""` to remove it. |
| `backdrop` | Moving backdrop behind the poster (H.264 fallback). |
| `trailerId` | YouTube ID of the trailer. |
| `tallyId` | Tally entry form. |
| `formLive` | `false` replaces the form with "Entries open soon". |
| `deadline` | Text shown above the entry rules, for example a closing date. |

## Credits

Avengers: Doomsday, its characters, the poster art and the Marvel logo belong to Marvel. The backdrop and music were made with ImagineArt.
