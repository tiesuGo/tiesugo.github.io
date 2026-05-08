# tiesugo.github.io

我的个人主页，部署在 GitHub Pages。

## 预览

直接用浏览器打开 `index.html`，或者在本地启动一个静态服务器：

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .
```

然后访问 <http://localhost:8000>。

## 结构

```
.
├── index.html     # 首页
├── 404.html       # 404 页面
├── styles.css     # 样式（含暗/亮主题）
├── script.js      # 交互脚本
├── favicon.svg    # 站点图标
└── .nojekyll      # 禁用 Jekyll，确保所有文件原样发布
```

## 自定义

- 文本：修改 `index.html` 中的标题、段落、项目链接即可。
- 主题色：改 `styles.css` 顶部的 `--grad`、`--primary`、`--primary-2`、`--accent`。
- 打字机候选词：改 `script.js` 中的 `words` 数组。
- 项目卡片封面：改 `styles.css` 里的 `.project-card__cover--*` 渐变。

## 部署

仓库名是 `tiesuGo.github.io`，推送到 `main` 分支后，GitHub Pages 会自动
把站点发布到 <https://tiesugo.github.io>。

在仓库的 **Settings → Pages** 里确认：

- Source: `Deploy from a branch`
- Branch: `main` / `(root)`

## License

MIT
