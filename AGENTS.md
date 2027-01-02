# For agents working in this repository

- **Someone wants a paper**: read [`template/SKILL.md`](template/SKILL.md) and follow it. Put their files exactly where they asked. If they did not say, use a new folder next to this repository and tell them where it is.
- **Someone wants to change the code**: `src/` is the source. `web/` and `template/app/` are built from it, so do not edit them by hand. Run `npm install` once, then `node tools/build.mjs --template`.
- Every question must have exactly one right answer. After changing how a type is generated, run `node tools/check.mjs 400 <type>`, for example `node tools/check.mjs 400 fold`. For the two block types, run `node tools/check.mjs bank pack 0-100` and the same with `grey`.
- `template/` must keep working when that one folder is copied somewhere else, with no packages installed.
- `README.md` and `README.zh-CN.md` say the same thing. Apart from the exam content itself, Chinese belongs only in `README.zh-CN.md`.
- If you change any text on the page, subset the fonts again with `zsh tools/fonts.sh`.
