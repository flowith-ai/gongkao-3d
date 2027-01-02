# 公考立体图推

[English](README.md) · [打开就做](https://flowith-ai.github.io/gongkao-3d/) · [89 秒教学视频](https://github.com/flowith-ai/gongkao-3d/releases/download/v1.0/gongkao-3d-demo.mp4) · [在 Flowith 上做一份自己的](https://flowith.io/community/gongkao-3d)

[![一张立体图推试卷，题目从纸上站起来](media/cover.jpg)](https://flowith-ai.github.io/gongkao-3d/)

**公考判断推理的立体图形专项卷。点哪道题，哪道题就从纸上站起来，折给你看，切给你看，拼给你看。**

10 类题型，每道都由程序现场出题、现场验算，保证只有一个答案。讲解不是视频，是在纸上实时演的，可以拖着转，可以自己动手折、切、拆。

| 折纸盒 | 截面 | 立体拼合 |
| --- | --- | --- |
| ![展开图折成纸盒，红笔标出相对面](media/fold.jpg) | ![一刀切过正方体，截面是正六边形](media/cut.jpg) | ![三块拼上去，红色的是答案](media/pack.jpg) |

## 能做什么

- **做题**：折纸盒、折纸盒辨方向、展开图补缺、四面体纸盒、截面、挖空体截面、三视图、反推俯视图、立体拼合、找灰块。选错了告诉你错在哪。
- **动手**：拖滑块折纸盒，随便下刀看截面，11 种展开图、切得出和切不出的图形都列好。
- **考场做法**：只有一支笔时怎么做，每类题该用多少秒，最容易错在哪。
- **诊断单**：做完一张卷，哪类错、哪类慢、先补什么，可以打印。
- **出卷**：十类题随便配，写上机构名字，打印试卷和答案讲解。或者发一个链接，学生打开就是同一张卷。
- **投屏讲**：上课时一步一步讲，键盘左右键翻。
- **速查表**：一张纸装下十类题要背的东西，可以打印。

手机和电脑都能用，不用登录，不收集任何数据。打开时会向 floflo.me 查一次访客在哪个国家或地区，只用来选对 Flowith 的链接，结果不保存。

## 做一份写着自己名字的

有 Node 18 以上就行，不用装别的：

```sh
git clone https://github.com/flowith-ai/gongkao-3d
cd gongkao-3d/template
node make.mjs examples/mixed.json out
```

`out/paper.html` 是装在一个文件里的整张卷，双击就能开，断网也能用。`out/answers.md` 是答案和讲解。要填的就这几行，都可以不填：

```json
{ "org": "你的机构名",
  "title": "立体图推周测",
  "mix": "all",
  "seed": 1 }
```

`mix` 可以是 `all`（十类各一道）、`box`（纸盒）、`cut`（截面）、`blocks`（方块）。想自己定每类几道，就不写 `mix`，改写 `counts`，例子见 [`custom.json`](template/examples/custom.json)：

| 键 | 题型 | 键 | 题型 |
| --- | --- | --- | --- |
| `fold` | 折纸盒 | `hol` | 挖空体截面 |
| `turn` | 折纸盒辨方向 | `view` | 三视图 |
| `patch` | 展开图补缺 | `top` | 反推俯视图 |
| `tet` | 四面体纸盒 | `pack` | 立体拼合 |
| `sect` | 截面 | `grey` | 找灰块 |

设置和 `seed` 都一样，出来的永远是同一张卷。

不想碰命令行，[网页](https://flowith-ai.github.io/gongkao-3d/)上也能出卷，免费，不用登录。想要一份自己的、说句话就能改的，就[在 Flowith 上打开这个项目](https://flowith.io/community/gongkao-3d?utm_source=github&utm_medium=readme&utm_campaign=gongkao-3d)。

## 让你自己的 Agent 来用

Claude Code、Codex、Cursor 等都能替你出卷：

```sh
npx skills add flowith-ai/gongkao-3d
```

然后直接说要什么：

> 给启明公考出一份卷子：折纸盒 5 道、截面 3 道，标题叫「第一次周测」。

出卷只需要这些。如果还想给卷子配讲解配音、开课海报或短视频，你的 Agent 可以用 [Flowith](https://flowith.io/agent?utm_source=github&utm_medium=readme&utm_campaign=gongkao-3d) 来做，这个项目也是 Flowith 做的。用不用随你；要用的话，需要 Flowith 账号，会消耗积分。我们跟 Agent 说了什么都公开写在 [`SKILL.md`](template/SKILL.md) 末尾，复刻项目时可以改掉或删掉。

## 改代码

```sh
npm install
node tools/build.mjs               # 打包到 web/
node tools/check.mjs 400 fold      # 连出 400 道折纸盒，逐道验算
node tools/check.mjs bank pack 0-100
node tools/check.mjs 10 solid      # 核对「切得出」那张表
```

把 `web/` 放到任何静态网站上就能用。

| 文件 | 做什么 |
| --- | --- |
| `src/gen.js` | 出题、造干扰项、写解析 |
| `src/geo.js` `src/solids.js` | 折叠、切割、投影、拼合的几何运算 |
| `src/bank.js` | 拼合和找灰块的种子，算得慢，先挑好 |
| `src/draw.js` `src/paper.js` | 平面图、卷面、红笔 |
| `src/models.js` `src/acts.js` | 立体模型和每一步讲解的动作 |
| `src/stage.js` | 光、影子、景深、桌面 |
| `src/content.js` `src/sheet.js` | 考场做法、速查表 |
| `src/main.js` | 界面 |

改过文案要重裁字体：`zsh tools/fonts.sh`，先按脚本开头的说明准备字体文件。网址后面加 `?q=5` 直接开第 5 题，`?fold=8` 换第 1 题的种子，其他题型同理。

截图和走查脚本要用 Chrome，先 `. tools/env`，路径不一样就自己设 `CH`。

## 说明

题目都是程序生成的，不是历年真题。每类题的用时是练习建议，不是官方规定。本项目和国家公务员局、任何考试机构都没有关系。

## 许可

代码用 [MIT](LICENSE)，随便用，商用也行。字体和依赖的许可见 [CREDITS.md](CREDITS.md)。
