# ahlye.com

ahlye.com 的静态网页，用 Vue 和 TypeScript 写。最外层（`/`）是产品列表，同行账的介绍在 `/travel/`。每一页都有英文、简体、繁体，中文的网址前面多 `/zh-cn` 或 `/zh-tw`。打开时先看浏览器的语言，对不上就用英文；自己在页面最下面选过的，以后照他选的。

## 我想改……

| 想做的事 | 改哪里 |
| --- | --- |
| 加一个新产品 | `src/products.ts`，复制一格再改内容。图片放 `public/`。版面会照产品数量自己排，不用改。还没准备好的写 `onlyDev: true`，只有 dev 看得到 |
| 改最外层的文字 | `src/text/home.ts` |
| 改同行账介绍页的文字、常见问题 | `src/travel/text/` 三个档案（三种语言） |
| 改分账文章 | `src/travel/articles/`，一篇有三个 HTML 档 |
| 加一篇新文章 | 照 `src/travel/articles.ts` 开头写的三步 |
| 改「自己架设」那一页 | `src/travel/open-source/`，每种语言一个 HTML 档。安装步骤要跟 [GitHub 的 README](https://github.com/MaxLye/travel) 一样 |
| 改颜色 | `src/style.css` 最上面 |
| 改浏览器分页上的图标 | 换掉 `public/favicon.png`（正方形，192×192） |
| 填 Google 广告的编号 | `src/config.ts` 的 `adsenseId` |
| 开了「付费移除广告」之后，让条款显示付费和退款 | `src/config.ts` 的 `sellsAdRemoval` 改成 `true` |
| 改使用指南、隐私说明、条款 | **不要在这里改**，见下面 |

使用指南、关于、隐私说明、条款和截图来自同行账专案，放在 `src/travel/from-app/` 和 `public/travel/img/`。要改的话，在同行账专案改好，再到那边执行 `npm run home`，就会送过来。这样两边的内容才会一样。

## 在自己的电脑看

第一次要先装：

```bash
npm install
```

边改边看，存档后画面会自动更新：

```bash
npm run dev
```

改完检查有没有漏改或打错，会列出是哪个档案、哪一行：

```bash
npm run check
```

产生正式的网页（放在 `dist`），会先做上面的检查，再看有没有坏掉的链接：

```bash
npm run build
```

`https://dev.ahlye.com` 一直开着 `npm run dev`，在服务器上存档就看得到，不用建置。改过 `vite.config.ts` 或装了新套件，要重新启动它：

```bash
systemctl restart ahlye-dev
```

## 上线

网站只显示 `release` 分支的内容。平常改的都推到 `main`，不会影响正式的网站。

要上线的时候：

1. 在 GitHub 开一个 PR，base 选 `release`，compare 选 `main`。
2. 按合并，大约一两分钟后就上线。

检查没过或有坏掉的链接时会停下来，网站维持原本的样子；可以在 GitHub 的 Actions 页面看原因。做法写在 `.github/workflows/deploy.yml`。

提交的说明里不要写 `[skip ci]`，写了 GitHub 就会跳过，不会上线。

### 第一次要设定的

1. 在 GitHub 开一个 **Public** 的 repo（免费帐号的 GitHub Pages 只能用公开的），把 `main` 推上去。`release` 先不要建。
2. Settings → Pages，**Source** 选 **GitHub Actions**。
3. 同一页的 **Custom domain** 填 `ahlye.com`。没填之前，网站的图和样式会读不到，这是正常的。
4. Settings → Environments → `github-pages` → **Deployment branches and tags** 选 Selected branches and tags，加上 `release`，有 `main` 就删掉。GitHub 预设可能只准 `main`，没改的话会上线失败。
5. 从 `main` 建立 `release` 分支（repo 首页的分支选单 → 打 `release` → Create branch）。建立后就会自动上线，在 Actions 看得到进度。
6. 到 Cloudflare 的 DNS，按 `ahlye.com` 那笔 CNAME 的 Edit，把 Target 改成 `maxlye.github.io`，云朵关掉（DNS only）。先看有没有别的记录指向 `ahlye.com`，有的话要先改走，不然会跟着跑到 GitHub。想让 `www.ahlye.com` 也转过来（可选），再加一笔 CNAME，Name 填 `www`，Target 一样。
7. 等 GitHub 做好证书，回到 Settings → Pages 勾 **Enforce HTTPS**。有时要等到隔天。

### 以后的新产品

先在 `src/products.ts` 加一格，再选一种做法：

- **只要一两页介绍**：直接在这个专案里加页面，网址是 `ahlye.com/产品名字/`。
- **产品自己一个网站**：另外用一个网址，例如 `产品名字.ahlye.com`，那一格连过去就好。

## 资料夹

```
src/
  main.ts            程式从这里开始
  routes.ts          哪个网址显示哪一页
  config.ts          网址（正式与 dev 各连各的）、Google 广告编号
  products.ts        ★ 产品列表
  languages.ts       有哪几种语言，第一个是预设的（英文）
  chooseLanguage.ts  打开网站时决定用哪种语言
  useLanguage.ts     每一页拿现在的语言
  usePageInfo.ts     每一页的标题和介绍（给浏览器和 Google）
  style.css          共用的样式
  text/              最外层的文字
  pages/             最外层、找不到这一页
  components/        共用的小零件：产品格、手机外框、语言切换
  travel/            同行账的全部东西：页面、文字、文章、样式
public/              图片，原样放到网站上
scripts/finish.ts    建置的最后一步：产生 sitemap、ads.txt，检查链接
```
