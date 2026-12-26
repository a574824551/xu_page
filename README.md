# 徐京徽个人网站 · 默认新版与简约版

正式站点为 <https://xujinghui.com.cn/>，简约版为 <https://xujinghui.com.cn/simple/>。日常维护使用 `main`，推送 Git 提交和发布网站是两个独立操作。

默认入口 `/` 保留设计师版的内容与动效。右上角「简约版」开关可切换到 `/simple/`，再次点击回到设计师版。刷新和站内翻页保留当前版本，重新访问根目录仍是新版。

## 版本存档

| Git 标签 | 提交 | 存档内容 |
| --- | --- | --- |
| `v2.1.0` | `4e23fab` | 本次清理前的线上双版本，含完整的 109 个发布文件 |
| `v2.0.0` | `d623fb3` | 设计师原版，`src/` 与交付包里的 95 个站点文件一致 |
| `v1.0.0` | `6c47e59` | 七页蓝白版，含当时的构建方式与照片，见 [历史说明](docs/v1.md) |

存档分支 `codex/portfolio-design-20261226` 保留在 `v2.1.0`。后续迭代从 `main` 新建分支，确认上线版本后用新标签记录对应提交，保留已有标签。

查看历史版本时，可在仓库根目录执行 `git worktree add --detach ../xu-v2.1.0 v2.1.0`，再进入新目录查看该版本的 `dist/`。这样不会切换当前工作目录的分支。对比完成后，在原仓库执行 `git worktree remove ../xu-v2.1.0`。

## 本地预览

使用 Node.js 22 和 Python 3，无需 npm 依赖。在仓库根目录依次执行：

```sh
node build.mjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

打开 <http://127.0.0.1:8765/>。资源路径相对于网站根目录，不能直接双击 index.html。预览结束后按 Ctrl+C。

## 内容与构建

- `simple/`：七页浅色简约版，沿用蓝白版的页面路径和资料。页面复用设计师版的 `src/archive.css`、`src/assets/` 下的标志、肖像和照片，独立样式与交互在 `simple/styles.css`、`simple/script.js` 中维护。履历、演讲和访谈使用原生折叠面板，访问带锚点的链接时自动展开对应记录。
- `ui/edition.css` 与 `ui/edition.js` 控制开关样式与跨版本锚点。开关由构建脚本注入两版页头，以普通链接保底；研究页对应简约版履历的论文区，项目和媒体分别对应设计师版履历和演讲中的分区。构建时只重写简约版的站内路径和独立资源路径。

- `src/`：首次导入时与设计师交付的 `xu-jinghui-portfolio.zip` 中的 `dist/` 完全一致。压缩包 SHA-256：`272ae0a928068ac6b3d779c2fc6205c3cd5c30056fe51c7c34f4e32a88955e3f`。未导入其他站点的托管配置。
- 后续内容、交互、样式和图片请编辑 `src/`，例如首页 `src/index.html`、项目 `src/works.js`、联系模块 `src/contact.js`。内页有静态文案，调整履历时请同时核对首页、内页及页面元数据。
- 联系表单会打开访客自己的邮件应用，邮件需要由访客在应用内发送。
- 构建脚本在空的临时目录中合并两版源码与开关，替换预览域名，生成首页 canonical、robots.txt 和 sitemap.xml。校验通过后整目录替换 `dist/`，自动移除已删除或改名的旧产物。校验失败时保留上一次成功的构建。
- 从本次清理起，`dist/` 由 `node build.mjs` 生成，Git 忽略整个目录。请把原始改动保存在 `src/`、`simple/` 或 `ui/`，直接修改 `dist/` 会在下次成功构建时丢失。
- 6 个正文页面：`/`、`/career/`、`/research/`、`/talks/`、`/projects/yongle/`、`/contact/`。旧的 `/projects/` 和 `/media/` 分别转至履历的项目区和演讲的媒体区，不重复计入站点地图。

## 验证与发布

运行 `node --test test/build.test.mjs` 可在临时目录验证首次构建、两版资源路径、旧文件清理和构建失败时的保护。测试不接触线上目录。

仅在确定要发布时，在服务器仓库根目录执行 `bash deploy/release.sh`。脚本先构建，再把 `dist/` 复制到 `/var/www/xujinghui.com.cn/releases/` 下的新目录，最后切换 `current` 软链接。保留脚本输出中的 `Published` 和 `Previous` 路径，方便核对与回退。
