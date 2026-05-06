# 🎨 AI数学动态模型合集

这是一个用AI生成的交互式数学动画合集，展示各种数学概念的可视化效果。

---

## 📦 项目结构

```
deploy/
├── index.html              # 首页（导航入口）
├── README.md               # 说明文档
├── docs/                   # 文档文件夹
│   └── README.md           # 完整部署说明
├── css/                    # 样式文件
│   └── common.css         # 公共样式（科技风格）
├── js/                     # JavaScript文件
│   └── navigator.js       # 导航系统
└── pages/                  # 动态模型页面
    ├── 矩形翻折三角形动态模型.html
    ├── 平面直角坐标系抛物线动态模型.html
    └── 四面体ABCD与双球动态模型.html
```

---

## 🚀 本地预览

### 方法一：直接打开

直接用浏览器打开 `index.html`

### 方法二：本地服务器（推荐）

```bash
# Python 3
python -m http.server 8000

# 然后访问 http://localhost:8000
```

---

## 🌐 部署到在线网页

### 推荐方案一：Cloudflare Pages（国内推荐）

#### 为什么选它？

- ✅ 完全免费
- ✅ 国内访问速度优秀
- ✅ 全球CDN加速
- ✅ 每次推送代码自动部署
- ✅ 支持自定义域名

#### 步骤：

1. **创建GitHub仓库**
   - 在GitHub上创建一个新仓库
   - 上传整个 `deploy/` 文件夹里的内容（注意：是文件夹里的内容，不是文件夹本身）

2. **用Cloudflare Pages部署**
   - 访问 [pages.cloudflare.com](https://pages.cloudflare.com)
   - 用Cloudflare账号登录
   - 点击 "Create a project" → "Connect to Git"
   - 选择你的GitHub仓库
   - 点击 "Begin setup" → "Save and Deploy"
   - 等待1-2分钟，完成！

---

### 推荐方案二：Vercel（最推荐）

#### 步骤：

1. **创建GitHub仓库**
   - 在GitHub上创建一个新仓库
   - 上传整个 `deploy/` 文件夹里的内容

2. **用Vercel部署**
   - 访问 [vercel.com](https://vercel.com)
   - 用GitHub账号登录
   - 点击 "Import Project"，选择你的仓库
   - 点击 "Deploy"
   - 等待1-2分钟，完成！

#### 优势：
- ✅ 全球CDN，访问快
- ✅ 自动HTTPS
- ✅ 每次推送代码自动部署
- ✅ 自定义域名
- ✅ 完全免费！

---

### 方案三：Netlify

#### 步骤：

1. **访问 [netlify.com](https://netlify.com)**
2. **拖拽文件夹**（可选）：直接把 `deploy/` 文件夹拖到Netlify
3. **或者用GitHub**：类似Vercel，关联仓库自动部署

#### 优势：
- ✅ 国内访问比Vercel好
- ✅ 拖放部署超简单
- ✅ 免费额度足够

---

### 方案四：GitHub Pages

#### 步骤：

1. **推送到GitHub**
2. **设置Pages**：
   - 进入仓库设置
   - 找到 "Pages"
   - Source选 `main` 分支
3. **等待几分钟**，访问 `https://用户名.github.io/仓库名`

#### 优势：
- ✅ 完全免费
- ✅ 与GitHub深度集成

#### 劣势：
- ❌ 国内访问较慢

---

## ➕ 如何添加新页面

### 1. 在 `pages/` 目录添加你的HTML文件

```
pages/
├── 新的数学模型.html    <-- 新添加
├── ...
```

### 2. 在 `index.html` 中添加导航

```html
<!-- 在nav-menu中添加 -->
<a href="#" class="nav-link" data-page="pages/新的数学模型.html">新模型</a>

<!-- 在models-grid中添加卡片 -->
<div class="model-card" data-page="pages/新的数学模型.html">
    <div class="card-icon">🔵</div>
    <h3>新模型名称</h3>
    <p>模型描述...</p>
    <button class="btn-primary">打开模型 →</button>
</div>
```

### 3. 在 `js/navigator.js` 的 `PAGE_CONFIG` 中添加配置

```javascript
const PAGE_CONFIG = {
    // ... 现有配置
    '新的数学模型.html': {
        title: '新模型名称',
        description: '模型描述'
    }
};
```

### 4. 推送部署！

---

## 📱 已包含的模型

| 模型 | 文件 | 功能 |
|------|------|------|
| 矩形翻折三角形 | 矩形翻折三角形动态模型.html | 四棱锥Q-ABCP变形，外接球展示 |
| 平面直角坐标系抛物线 | 平面直角坐标系抛物线动态模型.html | 动点轨迹，外接圆，切线 |
| 四面体ABCD与双球 | 四面体ABCD与双球动态模型.html | 四面体结构与双球空间关系 |

---

## 🎨 设计特点

- 🎯 **科技风格UI**：深蓝色主题，霓虹发光效果
- 📱 **响应式设计**：适配各种屏幕尺寸
- 🎬 **交互式动画**：流畅的动画体验
- 🧩 **模块化架构**：轻松添加新页面

---

## 📝 开发建议

1. **Git版本控制**：用Git管理所有文件
2. **自动部署**：推送到GitHub自动部署到Cloudflare/Vercel
3. **命名规范**：新模型文件名用中文，方便识别

---

## 💡 提示

推荐部署方案：
- **国内用户优先**：用 **Cloudflare Pages**，国内访问速度优秀
- **国际用户优先**：用 **Vercel**，全球访问最快

也可以两者都部署，提供双链接！

---

## 📧 联系

有问题欢迎反馈！
