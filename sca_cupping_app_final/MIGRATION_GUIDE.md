# SCA 咖啡杯測 App - 遷移指南

## 概述

本指南說明如何將 SCA 咖啡杯測 App 遷移到其他平台或環境。

## 專案結構

```
sca_cupping_app/
├── client/                 # React 前端應用
│   ├── src/
│   │   ├── pages/         # 頁面組件
│   │   ├── components/    # 可重用組件
│   │   ├── contexts/      # React Context
│   │   ├── hooks/         # 自訂 Hooks
│   │   ├── lib/           # 工具函數
│   │   ├── App.tsx        # 主應用組件
│   │   ├── main.tsx       # 入口點
│   │   ├── index.css      # 全局樣式
│   │   └── const.ts       # 常數定義
│   ├── public/            # 靜態資源
│   └── index.html         # HTML 模板
├── server/                # Express 後端應用
│   ├── db.ts             # 資料庫查詢幫助函數
│   ├── routers.ts        # tRPC 路由定義
│   ├── storage.ts        # S3 存儲幫助函數
│   └── _core/            # 核心基礎設施
├── drizzle/              # 資料庫架構和遷移
│   ├── schema.ts         # 資料庫表定義
│   └── migrations/       # 遷移文件
├── shared/               # 共享代碼
│   └── const.ts          # 共享常數
├── package.json          # 依賴管理
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 構建配置
├── drizzle.config.ts     # Drizzle ORM 配置
└── vitest.config.ts      # 測試配置
```

## 前置需求

- **Node.js**: 18.0 或更高版本
- **pnpm**: 9.0 或更高版本（或使用 npm/yarn）
- **MySQL/TiDB**: 資料庫服務
- **環境變數**: 見下文

## 環境變數配置

在新環境中，需要配置以下環境變數：

### 資料庫
```
DATABASE_URL=mysql://user:password@host:port/database
```

### OAuth 認證（Manus）
```
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im/oauth
JWT_SECRET=your_jwt_secret_key
OWNER_OPEN_ID=owner_open_id
OWNER_NAME=owner_name
```

### 應用配置
```
VITE_APP_TITLE=SCA 咖啡杯測 App
VITE_APP_LOGO=/logo.svg
```

### 可選：Manus 內置 API（用於存儲、LLM 等）
```
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your_frontend_api_key
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

## 安裝步驟

### 1. 克隆或解壓源代碼
```bash
# 如果使用 tar.gz 檔案
tar -xzf sca_cupping_app_source.tar.gz
cd sca_cupping_app
```

### 2. 安裝依賴
```bash
pnpm install
# 或使用 npm
npm install
# 或使用 yarn
yarn install
```

### 3. 配置環境變數
```bash
# 建立 .env.local 檔案
cp .env.example .env.local
# 編輯 .env.local 並填入實際的環境變數值
```

### 4. 初始化資料庫
```bash
# 推送資料庫架構
pnpm db:push
```

### 5. 啟動開發伺服器
```bash
pnpm dev
```

應用將在 `http://localhost:5173`（前端）和 `http://localhost:3000`（後端）啟動。

## 構建和部署

### 開發構建
```bash
pnpm dev
```

### 生產構建
```bash
pnpm build
```

構建產物將輸出到 `dist/` 目錄。

### 啟動生產伺服器
```bash
pnpm start
```

## 技術棧

| 層級 | 技術 | 版本 |
|------|------|------|
| 前端框架 | React | 19 |
| 前端樣式 | Tailwind CSS | 4 |
| 前端構建 | Vite | 最新 |
| 後端框架 | Express | 4 |
| API 層 | tRPC | 11 |
| 資料庫 ORM | Drizzle | 最新 |
| 資料庫 | MySQL/TiDB | - |
| 認證 | Manus OAuth | - |
| UI 組件 | shadcn/ui | - |

## 主要功能

### 1. 杯測會話管理
- 建立、查看、編輯、刪除杯測會話
- 記錄評估者名稱、日期、目的

### 2. 描述性評估（Descriptive Form）
- 8 項強度評分（0-10 刻度）
- 風味描述詞彙選擇
- 酸質類型和口感描述

### 3. 情感性評估（Affective Form）
- 8 項品質印象評分（1-9 刻度，精度 0.25）
- 自動計算最終分數
- 缺陷杯數和類型記錄

### 4. 樣品比較工具
- 視覺化對比多個樣品
- 進度條和表格展示
- 支援描述性和情感性評估比較

## API 端點

所有 API 端點都通過 tRPC 提供，位於 `/api/trpc`。

### 主要 tRPC 路由

```typescript
// 認證
trpc.auth.me.useQuery()
trpc.auth.logout.useMutation()

// 杯測會話
trpc.cupping.createSession.useMutation()
trpc.cupping.listSessions.useQuery()
trpc.cupping.getSession.useQuery()
trpc.cupping.deleteSession.useMutation()

// 描述性評估
trpc.cupping.createDescriptiveAssessment.useMutation()
trpc.cupping.getDescriptiveAssessments.useQuery()

// 情感性評估
trpc.cupping.createAffectiveAssessment.useMutation()
trpc.cupping.getAffectiveAssessments.useQuery()
```

## 資料庫架構

### 主要表

1. **users** - 使用者表
   - id: 主鍵
   - openId: OAuth ID
   - name: 使用者名稱
   - email: 電子郵件
   - role: 角色（user/admin）

2. **cuppingSessions** - 杯測會話表
   - id: 主鍵
   - userId: 使用者 ID
   - evaluatorName: 評估者名稱
   - date: 評估日期
   - purpose: 目的

3. **descriptiveAssessments** - 描述性評估表
   - id: 主鍵
   - sessionId: 會話 ID
   - sampleNumber: 樣品編號
   - fragranceIntensity: 香氣強度
   - aromaIntensity: 風味強度
   - ... 其他強度字段
   - flavorDescriptors: 風味描述詞彙
   - ... 其他描述字段

4. **affectiveAssessments** - 情感性評估表
   - id: 主鍵
   - sessionId: 會話 ID
   - sampleNumber: 樣品編號
   - fragranceScore: 香氣評分
   - aromaScore: 風味評分
   - ... 其他評分字段
   - finalScore: 最終分數
   - nonUniformCups: 不一致杯數
   - defectiveCups: 有缺陷杯數

## 自訂和擴展

### 修改顏色主題
編輯 `client/src/index.css` 中的 CSS 變數：
```css
@layer base {
  :root {
    --primary: 164 71 48; /* 焦糖棕色 */
    /* ... 其他顏色變數 */
  }
}
```

### 添加新頁面
1. 在 `client/src/pages/` 中建立新組件
2. 在 `client/src/App.tsx` 中添加路由
3. 如需後端支持，在 `server/routers.ts` 中添加 tRPC 程序

### 修改資料庫架構
1. 編輯 `drizzle/schema.ts`
2. 運行 `pnpm db:push` 推送遷移

## 部署建議

### 前端部署
- 使用 Vercel、Netlify 或其他靜態託管服務
- 構建命令：`pnpm build`
- 輸出目錄：`dist/`

### 後端部署
- 使用 Node.js 託管服務（Heroku、Railway、Render 等）
- 啟動命令：`pnpm start`
- 確保環境變數已正確配置

### 資料庫部署
- 使用託管 MySQL 服務（AWS RDS、DigitalOcean、Planetscale 等）
- 運行遷移：`pnpm db:push`

## 故障排除

### 資料庫連接失敗
- 檢查 `DATABASE_URL` 是否正確
- 確保資料庫服務正在運行
- 驗證防火牆設置

### OAuth 認證失敗
- 確認 `VITE_APP_ID` 和 `OAUTH_SERVER_URL` 正確
- 檢查回調 URL 配置

### 構建失敗
- 清除 `node_modules` 和 `dist` 目錄
- 重新安裝依賴：`pnpm install`
- 檢查 TypeScript 錯誤：`pnpm type-check`

## 支持和貢獻

如有問題或建議，請提交 Issue 或 Pull Request。

## 許可證

本項目遵循相應的開源許可證。

---

**最後更新**: 2025 年 11 月 19 日
