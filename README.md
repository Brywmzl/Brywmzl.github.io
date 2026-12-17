# Brywmzl 的 Hexo 博客

[博客首页](https://brywmzl.com/) 和 [MedBox](https://brywmzl.com/MedBox/) 共用一个 GitHub Pages 站点。

| 分支 | 用途 |
| --- | --- |
| `main` | 默认分支，保持空白 |
| `pages-source` | Hexo 源码、主题、文章和发布脚本 |
| `gh-pages` | 已发布的博客、域名文件 `CNAME` 和独立更新的 `MedBox/` |

## 本地预览

使用 Node.js 16.20.2 验证过 Hexo 4.2.1。首次使用可以直接克隆源码分支。

```powershell
git clone --branch pages-source https://github.com/Brywmzl/Brywmzl.github.io.git
Set-Location Brywmzl.github.io
npm ci
npm start
```

文章放在 `source/_posts/`，草稿放在 `source/_drafts/`。执行 `npm run build` 可生成本地 `public/`。原有文章的更新时间按内容校验保留，修改文章后 Hexo 会使用新的文件时间，也可在文章头部指定 `updated`。

## 发布博客

在 `pages-source` 上提交并推送准备公开的源码。以下命令以新增一篇文章为例，文件名替换成自己的文章路径。

```powershell
git add -- source/_posts/example.md
git diff --cached --stat
git commit -m "Add a blog post"
git push origin pages-source
npm run deploy:check
npm run deploy
```

`npm run deploy:check` 生成博客，对比最新的 `gh-pages`，检查域名、MedBox 和加密页面，只显示差异统计。`npm run deploy` 会按本地内容重新生成并推送网站。源码提交和网站发布是两个独立操作。

发布脚本只写入 Hexo 本次生成的路径，保留其他路径。删除文章或改动链接后，如需让旧网址下线，请在 `gh-pages` 单独核对并清理旧页面。如果推送时远端已有新提交，重新运行预检和发布即可。

## 受密码保护的文章

这个仓库是公开的。已经加密的文章通过 `protected-posts.json` 中的线上密文参与构建。换电脑后即使没有原稿，已有的加密页、归档和搜索索引也能生成。编辑受保护的文章时，从私人备份恢复对应的 Markdown 原稿和本地标签密码配置 `_config.private.json`。本地原稿优先于密文。更改受保护的文章后，换机发布前需同步更新的私人备份或密文。

新增加密文章时，先把对应的原稿路径加入 `.gitignore`，再写入密码或内容。提交前确认暂存区只包含准备公开的文件。`db.json`、`public/`、`.deploy_git/` 和本地密码配置均已忽略。

## 更新 MedBox

从 [MedBox 源码分支](https://github.com/Brywmzl/MedBox/tree/pages-source) 运行该项目的发布脚本。它只更新本站 `gh-pages` 的 `MedBox/`，并同步到 MedBox 仓库的 `gh-pages`。
