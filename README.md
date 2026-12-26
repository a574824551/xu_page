# 徐京徽个人网站 · 设计师版 v2

本分支从 `6c47e59`（蓝白版）分出，供版本对比和预览。创建分支不会发布站点。原版的源码、发布产物及构建方式可从该提交恢复，服务器配置说明见 [v1 文档](docs/v1.md)。

## 本地预览

使用 Node.js 22 和 Python 3，无需 npm 依赖。在仓库根目录依次执行：

```sh
node build.mjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

打开 <http://127.0.0.1:8765/>。资源路径相对于网站根目录，不能直接双击 index.html。预览结束后按 Ctrl+C。对比时请用独立克隆，避免切换线上工作目录的分支。

## 内容与构建

- `src/`：首次导入时与设计师交付的 `xu-jinghui-portfolio.zip` 中的 `dist/` 完全一致。压缩包 SHA-256：`272ae0a928068ac6b3d779c2fc6205c3cd5c30056fe51c7c34f4e32a88955e3f`。未导入其他站点的托管配置。
- 后续内容、交互、样式和图片请编辑 `src/`，例如首页 `src/index.html`、项目 `src/works.js`、联系模块 `src/contact.js`。内页有静态文案，调整履历时请同时核对首页、内页及页面元数据。
- `node build.mjs` 将静态源码复制到 `dist/`，将预览域名替换为正式域名，补齐首页 canonical、robots.txt 和 sitemap.xml。删除或重命名源文件时请同步移除对应旧产物。提交时同时保留 `src/` 和 `dist/` 的变更。
- 6 个正文页面：`/`、`/career/`、`/research/`、`/talks/`、`/projects/yongle/`、`/contact/`。旧的 `/projects/` 和 `/media/` 分别转至履历的项目区和演讲的媒体区，不重复计入站点地图。

## 发布前确认

本次只做版本迭代，不执行 `deploy/release.sh`。该脚本会切换线上站点。正式上线前应确认首页日期是否适合公开、社交账号的实际链接及移动端首次进入体验。联系表单会调用访客自己的邮件应用，仍须在邮件应用内发送，不是服务器代发。
