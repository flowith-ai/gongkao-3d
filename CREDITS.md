# 素材和依赖

题目、图形、模型、桌面、声音都是代码生成的，没有用外来图片、模型和录音。

## 字体

两款字体都按页面用到的字裁剪过，放在 `web/` 和 `template/app/`，继续按 SIL Open Font License 1.1 授权。

| 文件 | 原字体 | 许可 |
| --- | --- | --- |
| `serif.woff2` | [Noto Serif SC 思源宋体](https://fonts.google.com/noto/specimen/Noto+Serif+SC) | [OFL 1.1](licenses/OFL-NotoSerifSC.txt) |
| `hand.woff2` | [Long Cang 龙藏体](https://fonts.google.com/specimen/Long+Cang) | [OFL 1.1](licenses/OFL-LongCang.txt) |

## 依赖

- [three.js](https://github.com/mrdoob/three.js)，MIT
- [polygon-clipping](https://github.com/mfogel/polygon-clipping)，MIT（它带了 splaytree，MIT；robust-predicates，Unlicense）
- 许可原文在 [licenses/THIRD-PARTY.txt](licenses/THIRD-PARTY.txt)
- 打包用 [esbuild](https://github.com/evanw/esbuild)，截图和录屏用 [Playwright](https://github.com/microsoft/playwright)

## 视频

教学视频的画面从页面逐帧录出来，配音用 [Qwen3-TTS](https://huggingface.co/mlx-community/Qwen3-TTS-12Hz-1.7B-CustomVoice-bf16)（Apache 2.0），音效和配乐由 `rec/mix.py` 合成。
