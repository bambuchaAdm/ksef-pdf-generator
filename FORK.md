# Fork

Fork of [CIRFMF/ksef-pdf-generator](https://github.com/CIRFMF/ksef-pdf-generator) (MIT, see `LICENSE`), used by
[my-little-accounting](https://github.com/bambuchaAdm/my-little-accounting). Not an official Ministry of Finance release.

The only change: English texts (`src/lib-public/i18n/lang/en.ts`, `en.json`), which upstream leaves as placeholders.
Most come from the community translation in upstream PR #141; the rest were added here. The layout is upstream's.

Branches and tags:
- `main` follows upstream.
- `english` is an upstream release tag plus the translation; each build is tagged `<upstream tag>-en.<n>`, e.g. `1.1.48-en.1`.

New upstream release: rebase `english` onto the new tag, fill in the keys TypeScript reports as missing in `en.ts`
(`TranslationKey<typeof pl>` requires every Polish key), run `npm test`, tag.
