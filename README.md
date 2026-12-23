# alphaend-labs.github.io

AlphaEnd Labs 组织官网(静态站),通过 GitHub Pages 发布,自定义域名 **alphaendlabs.com**。

## 结构

```
index.html      # 首页:英文原文,样式与脚本内联在本文件
i18n/zh.js      # 中文文案,按 key 覆盖 index.html 里的英文
favicon.svg     # 站点图标(与导航标记统一)
CNAME           # 自定义域名:alphaendlabs.com
.nojekyll       # 跳过 GitHub Pages 的 Jekyll 处理,纯静态直出
assets/         # 静态资源:factorllm-1.0-technical-report.pdf(FactorLLM 1.0 技术报告)
```

## 中英文维护

- 英文原文直接写在 `index.html`;需要翻译的元素带 `data-i18n="key"`。
- 中文写在 `i18n/zh.js` 的 `window.I18N_ZH`,key 与 `index.html` 同名;页面标题和描述用 `doc.title`、`doc.desc`。
- 文案里带 HTML 标签(如 `<br>`、`<span class="accent">`)的,元素改用 `data-i18n-html`,中文值里保留同样的标签。
- **改英文时同步改对应的中文 key**;新增 key 两边一起加,否则中文页会显示英文原文。
- 语言切换:URL 不变,右上角按钮切换;`?lang=zh` / `?lang=en` 直接指定,选择记在浏览器 localStorage 里。

## 本地预览

```bash
python3 -m http.server 8000
# 英文:http://localhost:8000
# 中文:http://localhost:8000/?lang=zh
```

## 发布(GitHub Pages)

当前配置(已生效):

- Pages 从 `main` 分支根目录发布,**合入 `main` 即直接上线**;改动先走分支和 PR。
- 自定义域名由 `CNAME` 指定(`alphaendlabs.com`),已开启 Enforce HTTPS。
- `alphaend-labs.com` 与 `www.alphaendlabs.com` 均 301 跳转到 `alphaendlabs.com`。
- DNS:apex `alphaendlabs.com` 指向 GitHub Pages(A 记录指向 Pages IP,或用 Cloudflare 的 CNAME flattening)。
