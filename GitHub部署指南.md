# 第二个网站上线指南：成都景盛至诚 + GitHub Pages

这个网站是照昨天那个站完整复制出来的，页面结构、9 种语言、二维码弹窗、图片和交互都保留；只改了三处品牌元素：**公司名称、Logo、配色**。它仍然是纯静态网站，不需要服务器，也不需要国内 ICP 备案。

## 你现在手里已有的东西

| 项目 | 值 |
|---|---|
| 本地项目目录 | `C:/Users/Administrator/WorkBuddy/2026-12-04-20-45-20/jingsheng-auto-site` |
| 公司名称（中文） | 成都景盛至诚汽车贸易有限公司 |
| 公司名称（英文） | CHENGDU JINGSHENG ZHICHENG AUTOMOBILE TRADING CO., LTD |
| 构建命令 | `npm run build`，输出目录 `dist` |
| 自动部署工作流 | 已复制好：`.github/workflows/deploy.yml` |
| 待填写域名 | 你买完域名后填入 `public/CNAME` |
| Git 状态 | 已清掉旧仓库的 `.git` 历史，可以放心执行 `git init` |

---

## 第 0 步：买域名后先改 3 个地方

### 1. 改 `public/CNAME`

目前里面是占位值：

```
www.your-domain.com
```

买完域名后改成你的真实域名，例如：

```
www.你的域名.com
```

> 说明：当前用的是 GitHub Actions 自定义部署流程，GitHub 官方文档说这种方式下 `CNAME` 文件不是必须的；但建议保留并写对，将来切换发布方式也能直接用。真正生效的是后面在 Pages 设置里填的自定义域名。

### 2. 检查联系方式（重要）

复制过来的联系方式还是原来那家公司的：

- 文件：`src/data/site.ts` 里的 `contact` 对象
- 包含：电话、邮箱、地址、WhatsApp / 微信 / 邮箱链接
- 地址我已经先改成了 `中国 · 成都`
- 二维码图片在 `public/images/qr/`，如果新公司要用自己的二维码，直接同名覆盖即可

**上线前务必把这些换成新公司自己的，否则客户会联系到旧公司。**

### 3. 公司名称已改好，无需再动

- `src/data/site.ts` 的 `brand`
- `index.html` 的 `<title>`
- `src/i18n/LanguageContext.tsx` 的浏览器标签标题（已改为自动读取 `brand`，以后只改 `site.ts` 就行）

配色用的是 Logo 里的深藏蓝 `#263645` / `#162F3E` 和金色 `#CF9D3C`，已经写进 `tailwind.config.js` 的 `brand` 和 `gold` 两组颜色。

---

## 第 1 步：在 GitHub 新建一个仓库

1. 打开 <https://github.com/new>
2. Repository name 建议填：`jszc-auto`（或你喜欢的名字，例如 `jingsheng-export`）
3. 选择 **Public**
4. **不要**勾选 “Add a README file”、`.gitignore`、`license`（保持空仓库，避免首次 push 冲突）
5. 点 **Create repository**

记下两个信息：

- 你的 GitHub 用户名，例如 `ZhaoQuanWang`
- 仓库名，例如 `jszc-auto`

---

## 第 2 步：把本地网站传到 GitHub

用 **PowerShell** 打开项目目录：

```powershell
cd "C:/Users/Administrator/WorkBuddy/2026-12-04-20-45-20/jingsheng-auto-site"
```

如果提示 `git` 不识别，先执行一次：

```powershell
$env:Path += ';C:\Program Files\WorkBuddy\resources\vendor\PortableGit\cmd'
```

然后依次执行（把 `<你的GitHub用户名>`、`<仓库名>`、`<你的GitHub邮箱>` 换成真实值）：

```powershell
git init
git config user.name "<你的GitHub用户名>"
git config user.email "<你的GitHub邮箱>"
git add .
git commit -m "成都景盛至诚汽车贸易网站：复制站点并替换品牌"
git branch -M main
git remote add origin https://github.com/<你的GitHub用户名>/<仓库名>.git
git push -u origin main
```

认证方式：HTTPS push 时 GitHub 不再接受账号密码。推荐用 GitHub Desktop 登录后在图形界面 push；或者去 GitHub → Settings → Developer settings → Personal access tokens 生成带 `repo` 权限的 token，在命令行提示输入密码时粘贴 token。

---

## 第 3 步：启用 GitHub Pages（关键，别漏）

push 成功后：

1. 进入仓库 → **Settings** → **Pages**
2. Build and deployment 里的 **Source** 选成 **GitHub Actions**

这一步不做的话，Actions 会在 `Setup Pages` 步骤失败（Build 本身是成功的）。

然后手动触发一次部署：

- 进入 **Actions** 标签 → 左侧点 **Deploy to GitHub Pages** → 右侧点 **Run workflow**（中文界面是「运行工作流」）→ 选 `main` → 点绿色按钮

等 1–2 分钟，出现绿色对勾就成功。先用这个地址确认页面：

```
https://<你的GitHub用户名>.github.io/<仓库名>/
```

> 注意：这个临时地址用于测试。因为 `vite.config.ts` 里 `base: './'`，资源用相对路径，所以在子路径下也能正常显示。

---

## 第 4 步：绑定你买的新域名

假设你的域名是 `example.com`，对外主地址用 `www.example.com`。

### 4.1 配置 DNS

在域名注册商或 Cloudflare 的 DNS 管理里添加：

| 类型 | 名称 | 值 | 说明 |
|---|---|---|---|
| CNAME | `www` | `<你的GitHub用户名>.github.io` | 主访问地址 |
| A | `@` | `185.199.108.153` | 根域名跳转 |
| A | `@` | `185.199.109.153` | 根域名跳转 |
| A | `@` | `185.199.110.153` | 根域名跳转 |
| A | `@` | `185.199.111.153` | 根域名跳转 |

可选 IPv6：

| 类型 | 名称 | 值 |
|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

如果用 Cloudflare，**CNAME 记录必须保持灰云（DNS only）**，不要开橙色云代理，否则 GitHub 签证书会失败。

### 4.2 在 GitHub 里填自定义域名

仓库 → **Settings** → **Pages** → Custom domain 填入：

```
www.example.com
```

点 **Save**。等 DNS 生效后（几分钟到几小时），勾选 **Enforce HTTPS**，GitHub 会自动签发免费证书。

最后打开 `https://www.example.com`，地址栏出现小锁就完成了。

---

## 第 5 步：以后改内容怎么更新

```powershell
git add .
git commit -m "更新说明"
git push
```

GitHub Actions 会自动重新构建部署，1–2 分钟后线上就是新版本。**不用手动上传，不用碰服务器。**

常用修改位置：

- 公司名 / 简介 / 联系方式：`src/data/site.ts`
- 各语言页面文案：`src/i18n/translations.ts`
- 二维码图片：`public/images/qr/`（同名覆盖）
- 车辆 / 公司 / 新闻图片：`public/images/` 下对应目录（同名覆盖）
- 配色：`tailwind.config.js` 里的 `brand`、`gold`

---

## 和昨天那个网站的区别

| 项目 | 昨天的网站 | 第二个网站 |
|---|---|---|
| 公司 | 青岛瑔璟国际贸易有限公司 | 成都景盛至诚汽车贸易有限公司 |
| 仓库 | `ZhaoQuanWang/qjexport` | 你新建的仓库 |
| 域名 | `www.qjexport.com` | 你新买的域名 |
| CNAME | `www.qjexport.com` | `public/CNAME` 里改成新域名 |
| 配色 | 亮蓝科技风 | 深藏蓝 + 金色（来自新 Logo） |
| Logo | 原公司 Logo | 你上传的 JSZC Logo |
| 工作流 | 已验证可用 | 原样复制，无需重写 |

---

## 常见问题

- **打开显示 404**：确认 Settings → Pages 的 Source 是 GitHub Actions，且 Actions 最近一次运行是绿色。
- **HTTPS 勾不上**：确认 CNAME 记录值是 `你的用户名.github.io`、Cloudflare 是灰云、没有残留解析指向别处。
- **Actions 卡在 Setup Pages**：Pages 站点没启用，回到第 3 步。
- **git 不识别**：新开 PowerShell 窗口，或执行第 2 步里的 PATH 命令。
- **页面还是旧公司名**：检查 `src/data/site.ts` 和 `index.html`，改完重新 `git push`。
- **联系方式不对**：改 `src/data/site.ts` 的 `contact`，上线前一定要改。
