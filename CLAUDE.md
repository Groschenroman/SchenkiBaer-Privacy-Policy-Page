# SchenkiBär privacy policy page

A single prerendered static page (SvelteKit + `adapter-static`, Svelte 5 runes, Tailwind CSS 4). See README.md for the overview. The owner builds it with `npm run build` and uploads the contents of `build/` to their web host by hand, possibly into a subfolder.

## Before handing work back

Run `npm run check`, `npm run lint`, `npm run build` and `npx playwright test`.

## Things that are easy to get wrong

- **Paths must stay relative.** A Vite import of an image (`import icon from '../assets/icon.png'`) ends up as a root-absolute `/_app/...` URL in the prerendered HTML, which breaks when the site lives in a subfolder. Put such files in `static/` and reference them with `asset('name.png')` from `$app/paths`. In SvelteKit 3, `asset()` takes the name without a leading slash. After building, check `build/index.html` for `src="/` or `href="/`.
- **Dark only.** There is no light theme, theme switch or `light:` variant. The colours are CSS variables on `:root` in `src/routes/layout.css`.
- **The contact address** in `+page.svelte` uses hidden decoy `<span>`s against scrapers, in markup the owner supplied. Keep it exactly as it is, and never turn it into a `mailto:` link.
- **The bear's head outline** (`headOutline` in `Bear.svelte`, inside `<clipPath id="headAndShoulders">`) is the head's path in canvas coordinates, with the head's placement (`translate(650 432) scale(0.62) translate(-512 0)`) already applied to its points. It gets the same CSS transforms as the head `<g>`, around the same `transform-origin` (class `head`). Don't put the placement into its CSS transform: the transform origin would then also scale the placement, and the outline would end up far below the head, so the paws' shadows would disappear from the head.
- **Bear colours** use the fur variables (`--fur-light`, `--fur`, `--fur-shade`, `--fur-deep`) from the dark app icon. The original shapes are in `Design/make_bear.py` in the iOS app's repository.
- **Reduced motion:** the bear's animation loop in `Bear.svelte` must keep honouring `prefers-reduced-motion`.
