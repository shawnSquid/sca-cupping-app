# SCA 咖啡杯測 App

一個為 SCA（美國精品咖啡協會）咖啡杯測設計的全棧 Web 應用，支援描述性評估和情感性評估，提供樣品比較和分數計算功能。

## 功能特性

### 核心功能
- **杯測會話管理** - 建立、查看、編輯和刪除杯測會話
- **描述性評估** - 評估香氣、風味、味道、餘韻、酸質、甜感、口感等屬性
- **情感性評估** - 1-9 刻度評分（精度 0.25），自動計算最終分數
- **樣品比較工具** - 視覺化對比多個樣品的評估結果
- **使用者認證** - 基於 OAuth 的安全認證系統

### 技術特性
- **響應式設計** - 支援桌面、平板和行動設備
- **實時計算** - 自動計算最終分數和評估結果
- **中文介面** - 完整的繁體中文用戶界面
- **資料持久化** - MySQL/TiDB 資料庫存儲
- **類型安全** - 全 TypeScript 開發

## 快速開始

### 前置需求
- Node.js 18.0+
- pnpm 9.0+ (或 npm/yarn)
- MySQL 8.0+ 或 TiDB

### 安裝

```bash
# 克隆或解壓源代碼
git clone <repository-url>
cd sca_cupping_app

# 安裝依賴
pnpm install

# 配置環境變數
cp .env.example .env.local
# 編輯 .env.local 並填入實際的環境變數值

# 初始化資料庫
pnpm db:push

# 啟動開發伺服器
pnpm dev
```

應用將在以下位置啟動：
- 前端: http://localhost:5173
- 後端: http://localhost:3000

## 專案結構

```
sca_cupping_app/
├── client/              # React 前端應用
│   ├── src/
│   │   ├── pages/      # 頁面組件
│   │   ├── components/ # UI 組件
│   │   ├── hooks/      # 自訂 Hooks
│   │   └── lib/        # 工具函數
│   └── public/         # 靜態資源
├── server/             # Express 後端應用
│   ├── routers.ts      # tRPC 路由
│   ├── db.ts           # 資料庫查詢
│   └── _core/          # 核心基礎設施
├── drizzle/            # 資料庫架構
└── shared/             # 共享代碼
```

## 技術棧

| 層級 | 技術 |
|------|------|
| 前端框架 | React 19 |
| 前端樣式 | Tailwind CSS 4 |
| 前端構建 | Vite |
| 後端框架 | Express 4 |
| API 層 | tRPC 11 |
| 資料庫 ORM | Drizzle |
| 資料庫 | MySQL/TiDB |
| UI 組件 | shadcn/ui |
| 認證 | Manus OAuth |

## 主要頁面

### 首頁 (Home)
- 應用介紹
- 登入提示
- 快速導航

### 杯測會話 (CuppingSession)
- 會話列表
- 建立新會話
- 刪除會話

### 會話詳細 (CuppingDetail)
- 會話資訊概覽
- 描述性評估列表
- 情感性評估列表
- 樣品比較工具

### 描述性評估表格 (DescriptiveForm)
- 8 項強度評分（0-10 刻度）
- 風味描述詞彙選擇
- 酸質類型選擇
- 口感描述選擇

### 情感性評估表格 (AffectiveForm)
- 8 項品質印象評分（1-9 刻度，精度 0.25）
- 實時最終分數計算
- 缺陷杯數記錄
- 缺陷類型選擇

### 樣品比較工具 (SampleComparison)
- 多樣品選擇面板
- 視覺化比較表格
- 進度條展示評分強度
- 支援描述性和情感性評估比較

## 環境變數

詳見 `.env.example` 檔案。主要環境變數包括：

```
DATABASE_URL          # 資料庫連接字符串
VITE_APP_ID          # OAuth 應用 ID
JWT_SECRET           # JWT 簽名密鑰
OAUTH_SERVER_URL     # OAuth 伺服器 URL
VITE_APP_TITLE       # 應用標題
```

## 開發命令

```bash
# 開發伺服器
pnpm dev

# 構建生產版本
pnpm build

# 啟動生產伺服器
pnpm start

# 執行測試
pnpm test

# 類型檢查
pnpm type-check

# 資料庫遷移
pnpm db:push
pnpm db:generate
```

## API 文檔

所有 API 通過 tRPC 提供，位於 `/api/trpc` 端點。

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

### 核心表

1. **users** - 使用者表
2. **cuppingSessions** - 杯測會話表
3. **descriptiveAssessments** - 描述性評估表
4. **affectiveAssessments** - 情感性評估表

詳見 `drizzle/schema.ts`。

## 部署

### 前端部署
推薦使用 Vercel、Netlify 等靜態託管服務。

```bash
pnpm build
# 上傳 dist/ 目錄到託管服務
```

### 後端部署
推薦使用 Heroku、Railway、Render 等 Node.js 託管服務。

```bash
pnpm build
pnpm start
```

### 資料庫部署
使用託管 MySQL 服務（AWS RDS、DigitalOcean、Planetscale 等）。

## 遷移指南

詳見 `MIGRATION_GUIDE.md` 檔案，了解如何將應用遷移到其他平台。

## 故障排除

### 資料庫連接失敗
- 檢查 `DATABASE_URL` 是否正確
- 確保資料庫服務正在運行
- 驗證防火牆和網路設置

### OAuth 認證失敗
- 確認 `VITE_APP_ID` 和 `OAUTH_SERVER_URL` 正確
- 檢查回調 URL 配置

### 構建失敗
```bash
# 清除快取
rm -rf node_modules dist
pnpm install
pnpm build
```

## 貢獻

歡迎提交 Issue 和 Pull Request！

## 許可證

本項目遵循相應的開源許可證。

## 聯繫方式

如有問題或建議，請聯繫開發團隊。

---

**版本**: 1.0.0  
**最後更新**: 2025 年 11 月 19 日
