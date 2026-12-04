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

DNS 记录添加后，回到 GitHub：

1. 仓库 → **Settings** → **Pages**
2. Custom domain 确认是 `www.jszcauto.com`
3. 等 DNS 生效（几分钟到几小时），勾选 **Enforce HTTPS**
4. 打开 `https://www.jszcauto.com` 验证

> 我刚才查询时，GitHub 已把站点地址显示为 `http://www.jszcauto.com/`，但 HTTPS 还未强制开启——这是正常的，因为 DNS 记录还没指向 GitHub Pages。DNS 添加并生效后，GitHub 会自动签发证书，届时再打开 Enforce HTTPS 即可。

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
