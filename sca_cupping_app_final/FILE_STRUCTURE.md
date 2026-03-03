# SCA 咖啡杯測 App - 檔案結構和遷移檢查清單

## 檔案結構概覽

```
sca_cupping_app/
│
├── 📄 README.md                    # 專案主文檔
├── 📄 MIGRATION_GUIDE.md           # 遷移指南
├── 📄 FILE_STRUCTURE.md            # 本檔案
├── 📄 todo.md                      # 功能清單和開發進度
│
├── 📁 client/                      # React 前端應用
│   ├── index.html                  # HTML 入口點
│   ├── 📁 src/
│   │   ├── main.tsx               # React 應用入口
│   │   ├── App.tsx                # 主應用組件和路由
│   │   ├── index.css              # 全局樣式和主題
│   │   ├── const.ts               # 應用常數（標題、Logo）
│   │   │
│   │   ├── 📁 pages/              # 頁面組件
│   │   │   ├── Home.tsx           # 首頁
│   │   │   ├── CuppingSession.tsx # 杯測會話列表
│   │   │   ├── CuppingDetail.tsx  # 會話詳細頁面
│   │   │   ├── DescriptiveForm.tsx # 描述性評估表格
│   │   │   ├── AffectiveForm.tsx  # 情感性評估表格
│   │   │   ├── SampleComparison.tsx # 樣品比較工具
│   │   │   ├── NotFound.tsx       # 404 頁面
│   │   │   └── ComponentShowcase.tsx # 組件展示（開發用）
│   │   │
│   │   ├── 📁 components/         # 可重用 UI 組件
│   │   │   ├── DashboardLayout.tsx # 儀表板佈局
│   │   │   ├── DashboardLayoutSkeleton.tsx # 加載骨架屏
│   │   │   ├── ErrorBoundary.tsx  # 錯誤邊界
│   │   │   ├── AIChatBox.tsx      # AI 聊天組件
│   │   │   ├── Map.tsx            # Google 地圖組件
│   │   │   ├── ManusDialog.tsx    # Manus 對話框
│   │   │   └── 📁 ui/             # shadcn/ui 組件庫
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── tabs.tsx
│   │   │       ├── input.tsx
│   │   │       ├── label.tsx
│   │   │       ├── checkbox.tsx
│   │   │       ├── radio-group.tsx
│   │   │       ├── slider.tsx
│   │   │       ├── select.tsx
│   │   │       ├── dialog.tsx
│   │   │       ├── form.tsx
│   │   │       └── ... (其他 UI 組件)
│   │   │
│   │   ├── 📁 hooks/              # 自訂 React Hooks
│   │   │   ├── useComposition.ts
│   │   │   ├── useMobile.tsx
│   │   │   └── usePersistFn.ts
│   │   │
│   │   ├── 📁 _core/              # 核心 Hooks
│   │   │   └── hooks/
│   │   │       └── useAuth.ts     # 認證 Hook
│   │   │
│   │   ├── 📁 contexts/           # React Context
│   │   │   └── ThemeContext.tsx   # 主題上下文
│   │   │
│   │   └── 📁 lib/                # 工具函數
│   │       ├── trpc.ts            # tRPC 客戶端配置
│   │       └── utils.ts           # 通用工具函數
│   │
│   └── 📁 public/                 # 靜態資源
│       └── (favicon, logo 等)
│
├── 📁 server/                      # Express 後端應用
│   ├── routers.ts                 # tRPC 路由定義
│   ├── db.ts                      # 資料庫查詢幫助函數
│   ├── storage.ts                 # S3 存儲幫助函數
│   │
│   └── 📁 _core/                  # 核心基礎設施
│       ├── index.ts               # 伺服器入口點
│       ├── context.ts             # tRPC 上下文
│       ├── trpc.ts                # tRPC 伺服器配置
│       ├── cookies.ts             # Cookie 管理
│       ├── oauth.ts               # OAuth 認證流程
│       ├── env.ts                 # 環境變數驗證
│       ├── llm.ts                 # LLM API 集成
│       ├── imageGeneration.ts     # 圖像生成 API
│       ├── voiceTranscription.ts  # 語音轉文字 API
│       ├── notification.ts        # 通知系統
│       ├── dataApi.ts             # 資料 API
│       ├── map.ts                 # Google 地圖 API
│       ├── systemRouter.ts        # 系統路由
│       ├── sdk.ts                 # SDK 初始化
│       ├── vite.ts                # Vite 集成
│       └── 📁 types/
│           ├── cookie.d.ts
│           └── manusTypes.ts
│
├── 📁 drizzle/                     # 資料庫架構和遷移
│   ├── schema.ts                  # 資料庫表定義
│   ├── relations.ts               # 表關係定義
│   ├── drizzle.config.ts          # Drizzle 配置
│   └── 📁 meta/                   # 遷移元數據
│       ├── _journal.json
│       ├── 0000_snapshot.json
│       └── 0001_snapshot.json
│
├── 📁 shared/                      # 共享代碼
│   ├── const.ts                   # 共享常數
│   ├── types.ts                   # 共享類型定義
│   └── 📁 _core/
│       └── errors.ts              # 錯誤定義
│
├── 📁 patches/                     # npm 補丁
│
├── 📄 package.json                # 依賴和腳本
├── 📄 pnpm-lock.yaml              # 依賴鎖定檔案
├── 📄 tsconfig.json               # TypeScript 配置
├── 📄 vite.config.ts              # Vite 構建配置
├── 📄 vitest.config.ts            # Vitest 測試配置
├── 📄 drizzle.config.ts           # Drizzle ORM 配置
├── 📄 components.json             # shadcn/ui 配置
├── 📄 .prettierrc                 # Prettier 代碼格式化配置
├── 📄 .prettierignore             # Prettier 忽略檔案
├── 📄 .gitignore                  # Git 忽略檔案
└── 📄 vite.config.ts.bak          # Vite 配置備份
```

## 關鍵檔案說明

### 前端核心檔案

| 檔案 | 說明 |
|------|------|
| `client/src/App.tsx` | 主應用組件，定義所有路由 |
| `client/src/main.tsx` | React 應用入口點 |
| `client/src/index.css` | 全局樣式、Tailwind 配置、主題顏色 |
| `client/src/const.ts` | 應用標題、Logo 等常數 |

### 頁面組件

| 檔案 | 功能 |
|------|------|
| `client/src/pages/Home.tsx` | 首頁和應用介紹 |
| `client/src/pages/CuppingSession.tsx` | 杯測會話管理 |
| `client/src/pages/CuppingDetail.tsx` | 會話詳細頁面（4 個標籤） |
| `client/src/pages/DescriptiveForm.tsx` | 描述性評估表格 |
| `client/src/pages/AffectiveForm.tsx` | 情感性評估表格 |
| `client/src/pages/SampleComparison.tsx` | 樣品比較工具 |

### 後端核心檔案

| 檔案 | 說明 |
|------|------|
| `server/routers.ts` | tRPC 路由定義（所有 API 端點） |
| `server/db.ts` | 資料庫查詢幫助函數 |
| `server/_core/index.ts` | Express 伺服器配置 |
| `server/_core/context.ts` | tRPC 上下文（認證、用戶信息） |

### 資料庫檔案

| 檔案 | 說明 |
|------|------|
| `drizzle/schema.ts` | 所有資料庫表定義 |
| `drizzle/relations.ts` | 表之間的關係定義 |
| `drizzle.config.ts` | Drizzle ORM 配置 |

### 配置檔案

| 檔案 | 說明 |
|------|------|
| `package.json` | 依賴管理和 npm 腳本 |
| `tsconfig.json` | TypeScript 編譯器選項 |
| `vite.config.ts` | Vite 構建和開發伺服器配置 |
| `vitest.config.ts` | Vitest 單元測試配置 |
| `components.json` | shadcn/ui 組件庫配置 |

## 遷移檢查清單

在遷移到其他平台前，請確保完成以下步驟：

### 準備階段
- [ ] 備份所有源代碼和資料庫
- [ ] 記錄當前的環境變數和配置
- [ ] 確認所有功能都已測試並正常運作

### 代碼準備
- [ ] 確認所有檔案都已包含在 tar.gz 檔案中
- [ ] 檢查 `.gitignore` 是否正確配置
- [ ] 驗證沒有硬編碼的敏感信息（API 密鑰、密碼等）

### 環境準備
- [ ] 準備新環境的 `.env.local` 檔案
- [ ] 確認資料庫連接字符串正確
- [ ] 驗證 OAuth 配置和回調 URL

### 依賴準備
- [ ] 確認 Node.js 版本 >= 18.0
- [ ] 確認 pnpm 版本 >= 9.0
- [ ] 準備 `package.json` 中列出的所有依賴

### 資料庫準備
- [ ] 建立新資料庫實例
- [ ] 確認資料庫用戶權限
- [ ] 準備執行遷移的命令

### 部署準備
- [ ] 選擇前端託管平台（Vercel、Netlify 等）
- [ ] 選擇後端託管平台（Railway、Render 等）
- [ ] 準備資料庫託管服務（Planetscale、AWS RDS 等）

### 遷移執行
- [ ] 解壓源代碼檔案
- [ ] 安裝依賴：`pnpm install`
- [ ] 配置環境變數
- [ ] 初始化資料庫：`pnpm db:push`
- [ ] 本地測試：`pnpm dev`
- [ ] 構建生產版本：`pnpm build`
- [ ] 部署前端
- [ ] 部署後端
- [ ] 驗證所有功能正常運作

### 驗證階段
- [ ] 測試使用者認證流程
- [ ] 測試杯測會話建立和管理
- [ ] 測試描述性評估表格
- [ ] 測試情感性評估表格和分數計算
- [ ] 測試樣品比較工具
- [ ] 驗證資料持久化
- [ ] 檢查錯誤日誌

## 重要檔案修改指南

### 修改應用標題和 Logo
編輯 `client/src/const.ts`：
```typescript
export const APP_TITLE = "您的應用標題";
export const APP_LOGO = "/your-logo.svg";
```

### 修改顏色主題
編輯 `client/src/index.css` 中的 CSS 變數：
```css
@layer base {
  :root {
    --primary: 164 71 48; /* 焦糖棕色 RGB */
    /* ... 其他顏色變數 */
  }
}
```

### 添加新的資料庫表
1. 編輯 `drizzle/schema.ts` 添加新表定義
2. 運行 `pnpm db:push` 推送遷移

### 添加新的 API 端點
1. 編輯 `server/routers.ts` 添加新的 tRPC 程序
2. 在前端使用 `trpc.*.useQuery()` 或 `trpc.*.useMutation()`

### 添加新的頁面
1. 在 `client/src/pages/` 中建立新組件
2. 在 `client/src/App.tsx` 中添加路由

## 檔案大小統計

- 源代碼（不含 node_modules）：約 5-10 MB
- 完整專案（含 node_modules）：約 500+ MB
- 構建產物（dist）：約 2-3 MB

## 常見問題

### Q: 如何更新依賴？
A: 運行 `pnpm update` 或 `pnpm add package-name@latest`

### Q: 如何運行測試？
A: 運行 `pnpm test`

### Q: 如何檢查類型錯誤？
A: 運行 `pnpm type-check`

### Q: 如何格式化代碼？
A: 運行 `pnpm format`

### Q: 如何生成資料庫遷移？
A: 編輯 `drizzle/schema.ts` 後運行 `pnpm db:generate`

## 支持

詳見 `MIGRATION_GUIDE.md` 和 `README.md` 獲取更多幫助。

---

**最後更新**: 2025 年 11 月 19 日
