# alphaend-labs.github.io

AlphaEnd Labs 组织官网(静态站),通过 GitHub Pages 发布,自定义域名 **alphaendlabs.com**。

## 结构

```
index.html      # 首页(当前为占位骨架,待设计)
CNAME           # 自定义域名:alphaendlabs.com
.nojekyll       # 跳过 GitHub Pages 的 Jekyll 处理,纯静态直出
assets/         # 图片/CSS/JS 等静态资源(暂空)
```

## 本地预览

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 发布(GitHub Pages)

1. 把本仓推到 `alphaend-labs/alphaend-labs.github.io`(组织站的约定仓名);
2. Settings → Pages → Source 选 `Deploy from a branch`,分支 `main` / 根目录;
3. 自定义域名由 `CNAME` 文件指定(`alphaendlabs.com`),勾选 **Enforce HTTPS**;
4. DNS(建议托管在 Cloudflare):
   - apex `alphaendlabs.com` → GitHub Pages(A 记录指向 Pages IP,或用 Cloudflare 的 CNAME flattening);
   - 把 `alphaend-labs.com` 做 301 永久重定向到 `alphaendlabs.com`。

## 待办

- [ ] 首页设计(定位语 / 项目卡片 / research / 联系方式)
- [ ] 预留子域名入口:`bench.`(评测榜单)、`docs.`(文档)
