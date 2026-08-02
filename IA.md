# Portfolio 信息架构（Information Architecture）

> 受 Shopify Editions 启发的个人设计师作品集网站结构。
> 当前为模板阶段，所有项目内容以 `{{...}}` 占位，方便你后续替换为真实内容。

---

## 1. 全局设计系统（Design System）

| 类别 | 名称 | 用途 |
|---|---|---|
| **Base Background** | `#0A0A0A`（深炭黑） / `#F5F2ED`（米白） | 主背景，双主题切换 |
| **Accent** | `#D4FF3A`（电光青柠） | CTA、强调、动效高亮 |
| **Text Primary** | `#F5F2ED`（米白） | 标题、正文 |
| **Text Muted** | `#8A8A85` | 副文本、元信息 |
| **Display Font** | Space Grotesk | 大标题、数字 |
| **Body Font** | Manrope | 正文、UI |
| **Mono Font** | JetBrains Mono | 编号、标签 |

---

## 2. 导航 Navigation（Fixed）

```
┌──────────────────────────────────────────────────────────────────────┐
│  {{Designer Name}}    WORKS   STUDIO   CONTACT         [Get in touch →] │
└──────────────────────────────────────────────────────────────────────┘
```

- 滚动 100px 后背景从透明 → 模糊毛玻璃
- 当前 section 自动高亮对应 nav item

---

## 3. Section 列表（自上而下）

### 3.0 项目分类（10 个项目，**所有项目都不显示年份**）

| # | 项目（标题） | 标题上方小字（meta） | 图片数 |
|---|---|---|---|
| 01 | Stay Wise, Stay *True*. | CAMPAIGN · BRAND IDENTITY | 5 |
| 02 | SUNNYUP | EDUCATIONAL DESIGN · PACKAGING | 4 |
| 03 | Consolation *Reticule* | SOCIAL DESIGN · EDITORIAL | 4 |
|   | → 介绍：COVID-19 封控期间的个人档案项目（不是"塑料袋依赖"，已更正） | | |
| 04 | Real Symptom, *Fake Prescription* | ART · EXHIBITION · EDITORIAL | 4 |
| 05 | Autumn Rush — *D&AD Brief* | MUSIC FESTIVAL · BRAND IDENTITY | 5 |
| 06 | SEAFRONT | CAMPING BRAND · TOUCHPOINTS | 4 |
| 07 | Abaka AI | AI BRAND · COMMERCIAL WORKS | 4 |
| 08 | 2077 AI *· 2077 Ventures* | AI BRAND · COMMERCIAL WORKS | 2 |
| 09 | REX *Dollars* | AI BRAND · COMMERCIAL WORKS | 1 |
| 10 | 整数智能 *· Molar Intelligence* | AI BRAND · COMMERCIAL WORKS | 2 |

> **图片展示原则**：用户提供的所有图片**不裁剪、不修改**，按 1-2-3-4-5 顺序 100% 宽显示（保持 16:9 原始比例）。
> **项目标题样式**：每个项目标题**单行**（`white-space: nowrap`），字号 `clamp(1.6rem, 3.8vw, 3.4rem)`（比初始版小一档）。
> **扩展模板**：要新增项目，按 `p{N}-{i}.jpg` 命名图片 → 在 Works 列表加 `<li>` → 在 HTML 加 `<article class="project project--gallery" id="project-0N">` → 单行标题 + lead 段落 + 全宽图栈（带 figcaption）。

### 3.1 HERO — 开场视觉
- **布局**：满屏，居中或偏左
- **内容**：
  - 超大标题：`{{Designer Name}}`（行高 0.9，字号 clamp(80px, 12vw, 220px)）
  - 副标题：`Brand & Visual Designer based in {{City}}`
  - 右侧或底部小字：`Available for select projects · 2026`
  - 滚动指示器（动态呼吸）
- **动效**：文字逐行 reveal（IntersectionObserver + CSS translate）

### 3.2 MANIFESTO — 创作宣言
- **布局**：单列大段文字，垂直居中
- **内容**（用户 2026-08-02 更新）：
  > "I see design as a bridge between strategic thinking and human emotion, creating visual languages that give brands a meaningful voice."
  - 高亮短语（em/绿色）：`human emotion` + `meaningful voice`
- **动效**：进入视口时逐词高亮

### 3.3 SELECTED WORKS — 作品索引
- **布局**：编号列表（01–06），每行 hover 显示项目封面预览
- **内容**：
  ```
  01  Brand Identity        /  {{Client A}}         2025
  02  Exhibition Design     /  {{Event B}}          2025
  03  Product UI            /  {{Product C}}        2024
  04  Campaign              /  {{Brand D}}          2024
  05  Editorial             /  {{Magazine E}}       2024
  06  Packaging             /  {{Studio F}}         2023
  ```
- **动效**：hover 弹出图片预览（cursor 跟随），点击跳转到对应 case section

### 3.4 PROJECT 01 — 案例研究（大版块）
- **布局**：上下结构
  - 顶部：编号 + 类别 + 客户 + 年份
  - 中部：满屏 hero 图（带 parallax）
  - 底部：项目简介（左）+ 视觉网格（右）
- **内容**：
  - Title: `{{Project 01 Name}}`
  - Tag: `BRAND IDENTITY · 2025`
  - Description: 2-3 段项目背景、挑战、解决方案
  - Gallery: 3-4 张过程图/成品图
- **动效**：图随滚动 parallax，文字逐段 reveal

### 3.5 PROJECT 02 — 案例研究（异构布局）
- 左侧 sticky 文字 + 右侧滚动切换图片（横向 scroll-driven）

### 3.6 PROJECT 03 — 案例研究（全屏沉浸式）
- 满屏视频/大图 + 中心文字 overlay

### 3.7 MORE WORKS — 更多作品网格
- 2x3 / 3x2 网格，hover 上升 + 阴影变化

### 3.8 STUDIO — 关于/能力
- **布局**：左肖像 / 大图 + 右 bio 文字
- **内容**：
  - 名字、所在地、年份
  - 个人简介 200-300 字
  - Capabilities 列表：Brand Identity / Exhibition / UI Visual / Campaign / Editorial / Packaging
  - Clients Logo 墙（可选）
- **动效**：bio 文字 reveal，logo 墙逐个淡入

### 3.9 RECOGNITION — 荣誉/合作（可选）
- 简洁列表：Awwwards / BrandNew / 客户 logo

### 3.10 CONTACT — 联系方式
- **布局**：满屏大标题
- **内容**：
  ```
  Let's build
  something memorable.
  
  {{hello@yourname.com}}
  [Schedule a call →]
  ```
- **动效**：hover 邮箱时背景色块移动

### 3.11 COMMERCIAL — 公司合集区（07–10）
- **Section Header**：
  - Label: `— 07 / COMMERCIAL WORK`
  - 标题：`Four brands, one design language.`
  - 简介：2-3 段介绍你作为公司设计师的经历
- **每个子合集（07/08/09/10）布局**：
  - 顶部：编号 + 公司名 + 时间范围
  - 标题：`{{Company X}}` / `Brand Systems · 2023–2025`
  - 简介：1 段该合集的项目背景
  - **2x2 品牌作品网格**：
    - 4 个品牌，每个 1 张主图 + 品牌名 + 简短作品类型
    - hover：图片放大 + 品牌名变强调色
    - 移动端：4 个堆叠为单列
- **示例子项**：
  ```
  Brand A    品牌识别系统
  Brand B    营销活动视觉
  Brand C    包装设计
  Brand D    数字 UI
  ```

### 3.12 FOOTER
- 左：© 2026 {{Designer Name}}
- 中：社交链接（Instagram / Behance / LinkedIn / Are.na）
- 右：Back to top ↑

> **Note:** "Studio" 区已重命名为 **"About"**（`#about`）。内容更个人化 —— 第一人称 bio、independent designer 角度、两个子区分别叫 "What I do" 和 "Trusted by"。
>
> **About 副本（用户 2026-08-02 更新）**：
> - P1: "I am a brand designer exploring the intersection of technology, strategy, and visual communication. With a focus on AI and B2B industries, I translate complex ideas into clear, structured, and impactful brand narratives."
> - P2: "Through systematic thinking and cross-cultural perspectives, I create visual identities and experiences that help technology brands communicate with clarity and confidence across global markets."

---

## 4. 交互动效一览

| 动效 | 实现 |
|---|---|
| Smooth scrolling | Lenis (CDN) |
| Text reveal (逐字/逐行) | IntersectionObserver + CSS translateY |
| Section transition | 透明度 + Y 位移 stagger |
| Image parallax | transform: translateY(scrollY * speed) |
| Cursor | 自定义圆形 cursor，hover 时放大 + 文本变化 |
| Page load | 首屏 loader：名字 reveal + 进度条 → 卸载 |
| Hover | 项目索引行 hover 弹出图片 + 颜色反转 |
| Magnetic CTA | 鼠标靠近按钮时按钮轻微吸附 |

---

## 5. 待你提供的内容清单

### A. 基础信息
- [ ] 你的名字（中文 / 英文）
- [ ] 所在城市
- [ ] 个人简介 200-300 字
- [ ] 邮箱、社交账号链接

### B. 6 个个人项目素材（每个项目）
- [ ] 项目名称
- [ ] 客户/品牌名
- [ ] 年份、类别
- [ ] 简短描述 2-3 段（背景/挑战/方案）
- [ ] 主视觉图 1 张（横版 16:9 或 4:3，建议 ≥2400px 宽）
- [ ] 过程图/细节图 2-4 张

### C. 4 个公司合集素材（每个合集）
- [ ] 公司名 / 合集标题
- [ ] 时间范围（起止年月）
- [ ] 合集简介 1 段
- [ ] **4 个子品牌作品**（每个）：
  - 品牌名
  - 作品类型（如 Brand Identity / Packaging / Campaign / UI）
  - 主视觉图 1 张

### D. 可选
- [ ] 头像照
- [ ] 客户 logo 墙
- [ ] 荣誉/获奖记录
- [ ] 强调色偏好（默认 `#D4FF3A`）

---

## 6. 文件结构

```
portfolio/
├── index.html              # 单页主入口
├── IA.md                   # 本文档
├── styles/
│   ├── main.css            # 设计系统 + 布局
│   ├── animations.css      # 动效
│   └── responsive.css      # 响应式
├── scripts/
│   ├── main.js             # 初始化
│   ├── scroll.js           # Lenis + 滚动监听
│   └── reveal.js           # IntersectionObserver
└── assets/
    └── images/             # 占位图 & 之后你提供的项目图
```
