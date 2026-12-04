# 第二个网站上线状态：成都景盛至诚 / jszcauto.com

这个网站完整复制了昨天的站点结构、9 种语言、二维码弹窗和图片交互，只改了公司名称、Logo 和配色。纯静态网站，无需服务器，也无需国内 ICP 备案。

## 已经完成的部分

| 项目 | 状态 |
|---|---|
| 本地项目 | `C:/Users/Administrator/WorkBuddy/2026-12-04-20-45-20/jingsheng-auto-site` |
| 公司名称 | 成都景盛至诚汽车贸易有限公司 / CHENGDU JINGSHENG ZHICHENG AUTOMOBILE TRADING CO., LTD |
| 代码推送 | 已推送到 `https://github.com/ZhaoQuanWang/jszcauto.git`，分支 `main`，提交 `6d87699` |
| `public/CNAME` | 已改为 `www.jszcauto.com` |
| GitHub Pages | 已启用，构建来源为 **GitHub Actions**，自定义域名已设为 `www.jszcauto.com` |
| 自动部署 | `.github/workflows/deploy.yml` 已随代码推送，push 后自动构建部署 |
| 域名 DNS 托管 | 已查到权威服务器是 `lou.ns.cloudflare.com` / `zainab.ns.cloudflare.com` |
| 配色 | 深藏蓝 `#263645` / `#162F3E` + 金色 `#CF9D3C`（来自新 Logo） |

---

## 还差一步：在 Cloudflare 添加 DNS 记录

域名 `jszcauto.com` 的 DNS 在 Cloudflare。登录 Cloudflare → 选中 `jszcauto.com` → **DNS** → **Records**，添加下面两条：

### 1）主访问地址（www）

| 类型 | 名称 | 目标 | 代理状态 |
|---|---|---|---|
| CNAME | `www` | `zhaoquanwang.github.io` | **仅 DNS（灰云）** |

> CNAME 的值填 `zhaoquanwang.github.io`，**不要**带仓库名 `jszcauto`，也不要带 `https://`。

### 2）根域名跳转到 www

| 类型 | 名称 | 值 |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

可选 IPv6（推荐一起加）：

| 类型 | 名称 | 值 |
|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

**关键：CNAME 记录必须保持灰云（DNS only）**。开启橙色云代理会拦截 GitHub 的 HTTPS 证书签发，导致 HTTPS 一直勾不上。

如果 Cloudflare 里有旧的占位 A 记录或 `*` 通配符记录，先删掉再加上面的记录。

---

## DNS 生效后要做的最后一步

GitHub 侧已全部设置完成：

- Pages 地址已显示为 `https://www.jszcauto.com/`
- **Enforce HTTPS 已开启**（已通过 GitHub API 打开）
- Pages 状态为 `built`，直接指定 GitHub IP 访问返回 200

> 如果你本机打开 `https://www.jszcauto.com` 暂时还是打不开，多半是本地 DNS / 代理缓存还没刷新。站点本身已经部署成功，稍后再试即可。

临时测试地址（DNS 未生效时可用）：

```
https://zhaoquanwang.github.io/jszcauto/
```

因为 `vite.config.ts` 里设置了 `base: './'`，资源使用相对路径，所以在子路径下也能正常显示。

---

## 上线前必须替换的内容

目前网站里的联系方式和二维码仍是从昨天站点复制过来的旧公司信息：

- 文件：`src/data/site.ts` 的 `contact` 对象
- 内容：电话、邮箱、WhatsApp / 微信 / 邮箱链接
- 地址：已先改为 `中国 · 成都`
- 二维码：`public/images/qr/` 下的 5 张图片，若有新公司二维码，直接同名覆盖

**务必改成新公司自己的，否则客户会联系到旧公司。**

---

## 已做的性能与移动端优化

- 所有 WebP 图片重新压缩并缩放：图片总量 **3.64 MB → 2.68 MB**，节省约 26%。
- 移动端首屏不再下载大尺寸 Hero 图（改用 1×1 透明占位 + 桌面端 `<source>`），首屏总请求 **449 KB → 323 KB**。
- 桌面端 Hero 图仍然正常加载，并加了 `preload`（仅桌面端）。
- 所有列表图片都带 `loading="lazy"` 与 `decoding="async"`；Logo 和 Hero 图使用 `fetchPriority="high"`。
- 已用真实 390px 手机视口验证：页面宽度 390，无横向滚动，页头、语言切换、菜单按钮、标题和按钮均完整显示。
- 未引入任何外部字体或第三方脚本，JS/CSS gzip 后约 110 KB。
- 默认语言为英文，手机和电脑完全一致；只有用户手动切换或链接带 `?lang=zh` 时才会显示中文。

> 新增或替换图片时，建议继续用 WebP；车辆图控制在 900px 宽以内，公司/新闻图控制在 1280px 宽以内。

---

## 以后怎么更新网站

改完本地文件后执行：

```powershell
cd "C:/Users/Administrator/WorkBuddy/2026-12-04-20-45-20/jingsheng-auto-site"
git add .
git commit -m "更新说明"
git push
```

GitHub Actions 会自动重新构建部署，1–2 分钟后线上就是新版本。不用手动上传，不用碰服务器。

常用修改位置：

- 公司名 / 简介 / 联系方式：`src/data/site.ts`
- 各语言页面文案：`src/i18n/translations.ts`
- 二维码图片：`public/images/qr/`（同名覆盖）
- 车辆 / 公司 / 新闻图片：`public/images/` 下对应目录（同名覆盖）
- 配色：`tailwind.config.js` 里的 `brand`、`gold`

---

## 常见问题

- **打开显示 404**：确认 Settings → Pages 的 Source 是 GitHub Actions，且 Actions 最近一次运行是绿色。
- **HTTPS 勾不上**：确认 CNAME 记录值是 `zhaoquanwang.github.io`、Cloudflare 是灰云、没有残留解析指向别处。
- **Actions 里有两个工作流**：`Deploy to GitHub Pages` 是我们要用的自定义工作流；`pages build and deployment` 是启用 Pages 时自动生成的，失败不影响自定义工作流。
- **git 不识别**：新开 PowerShell 窗口，或执行 `$env:Path += ';C:\Program Files\WorkBuddy\resources\vendor\PortableGit\cmd'`。
- **联系方式不对**：改 `src/data/site.ts` 的 `contact`，push 后自动生效。
