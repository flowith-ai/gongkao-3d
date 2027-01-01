# Gongkao 3D

[中文](README.md) · [Open it](https://flowith-ai.github.io/gongkao-3d/) · [Watch the 89-second walkthrough (Chinese)](https://github.com/flowith-ai/gongkao-3d/releases/download/v1.0/gongkao-3d-demo.mp4) · [Make your own on Flowith](https://flowith.io/community/gongkao-3d)

[![An exam paper whose questions stand up from the page](media/cover.jpg)](https://flowith-ai.github.io/gongkao-3d/)

**A practice paper for the spatial reasoning section of China's civil service exam. Click a question and it stands up from the page: it folds, gets cut, and fits together in front of you.**

Ten question types. Every question is generated and checked by code, so there is exactly one right answer. The explanations are not videos. They play on the paper in real time, and you can turn, fold, cut and take apart everything yourself.

Teachers can set a paper, put their school's name on it, print it, or send a link that opens the same paper for every student. The interface is in Chinese.

## Make one with your own name

Node 18 or later, nothing else to install:

```sh
git clone https://github.com/flowith-ai/gongkao-3d
cd gongkao-3d/template
node make.mjs examples/mixed.json out
```

`out/paper.html` is the whole paper in one file and works offline. `out/answers.md` has the answers and explanations.

## Change the code

```sh
npm install
node tools/build.mjs
node tools/check.mjs 400 fold
```

`web/` is a static site. The [Chinese README](README.md) explains each source file.

## Notes

The questions are generated and are not past exam questions. This project is not connected to China's National Civil Service Administration or any exam body.

Code is under [MIT](LICENSE). Fonts and dependencies are listed in [CREDITS.md](CREDITS.md).
