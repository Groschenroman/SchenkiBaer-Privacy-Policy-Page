<p align="center">
  <img src=".github/app-icon-rounded.png" width="128" alt="SchenkiBär app icon: a bear holding a present">
</p>

# SchenkiBär – Privacy Policy Page

The privacy policy page of [SchenkiBär](https://github.com/Groschenroman/SchenkiBaer), an iPhone app for collecting gift ideas. In short: the app collects no data at all. The page says so in German and English, in the dark theme of the app, with the app's bear peeking up from the bottom edge, reading along and nodding now and then.

It's a single static page, built with SvelteKit, TypeScript and Tailwind CSS.

## Development

```sh
npm install
npm run dev        # local server with live reload
npm run check      # type check
npm run lint       # ESLint
npm test           # Playwright end-to-end tests
```

## Deployment

```sh
npm run build
```

writes the finished site as plain HTML, CSS and JavaScript to `build/`. Copy that folder's contents to any static web host, at the domain's root or in any folder: all paths in it are relative. Files that the page references by their name, like the app icon, go in `static/` and are linked with `asset()` from `$app/paths`.

## The bear

The bear at the bottom (`src/routes/Bear.svelte`) is drawn from the same shapes as the app's bear and icon (`Design/make_bear.py` in the app's repository), in the colours of the dark app icon.

## License

The SchenkiBär privacy policy page, including its code, the bear and the app icon, is vibe-coded 2026 by [Groschenroman](https://github.com/Groschenroman) using Anthropic's CLAUDE CODE model "Opus 5.5" and licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/). You may share and adapt it for non-commercial purposes, as long as you credit the author and share your changes under the same license. See [LICENSE](LICENSE) for the full text.
