# Photos

Drop files here (jpg / png / webp) with these exact names, then rebuild (`npm run build:export`).
Anything missing is simply not shown on the live site.

| File name | Where it appears |
|---|---|
| `portrait.jpg` | your big round photo (home + About). Square, face centred, at least 600×600 |
| `about-1.jpg` … `about-6.jpg` | "Moments" grid on the About page |
| `story-1.jpg` … `story-4.jpg` | a picture beside each chapter of your story (same order as the chapters) |
| `<slug>-cover.jpg` | wide cover on an item's page, e.g. `kalamechin-cover.jpg`, `mythicany-cover.jpg` (4:3 works well) |
| `<slug>-1.jpg` … `<slug>-6.jpg` | gallery/screenshots on an item's page, e.g. `kalamechin-1.jpg` |

`<slug>` is the last part of the page address: `/en/projects/kalamechin` → `kalamechin`.
While you run `npm run dev`, empty slots show a dashed box with the file name it expects.
