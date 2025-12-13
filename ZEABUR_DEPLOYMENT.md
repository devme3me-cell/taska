# Zeabur 部署指南

## 前置要求

1. 已註冊 [Zeabur](https://zeabur.com) 帳號
2. 已將此專案推送到 GitHub/GitLab
3. 已設定好 Supabase 資料庫

## 部署步驟

### 1. 連接 Git Repository

1. 登入 [Zeabur Dashboard](https://dash.zeabur.com)
2. 點擊 **Create New Project**
3. 選擇 **Deploy from GitHub** (或 GitLab)
4. 授權 Zeabur 存取你的 repository
5. 選擇此專案的 repository

### 2. 配置環境變數

在 Zeabur 專案設定中添加以下環境變數：

```env
NEXT_PUBLIC_SUPABASE_URL=你的Supabase專案URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的Supabase匿名金鑰
```

**如何獲取 Supabase 憑證：**
1. 前往 [Supabase Dashboard](https://app.supabase.com)
2. 選擇你的專案
3. 前往 **Settings** > **API**
4. 複製 **Project URL** 和 **anon public** key

### 3. 部署設定

Zeabur 會自動偵測 Next.js 專案並使用正確的設定：

- **Framework**: Next.js
- **Build Command**: `bun run build` 或 `npm run build`
- **Start Command**: `bun run start` 或 `npm run start`
- **Node Version**: 20.x (自動偵測)

### 4. 部署

1. 確認環境變數已正確設定
2. 點擊 **Deploy** 按鈕
3. 等待建置完成（約 2-5 分鐘）
4. 部署成功後會獲得一個 `.zeabur.app` 域名

### 5. 自訂域名（可選）

1. 在 Zeabur 專案設定中點擊 **Domains**
2. 點擊 **Add Domain**
3. 輸入你的自訂域名
4. 依照指示在你的 DNS 服務商設定 CNAME 記錄

## 資料庫設定

### Supabase 設定

確保已在 Supabase 執行以下操作：

1. **執行 Schema SQL**
   ```bash
   # 在 Supabase SQL Editor 中執行 supabase-schema.sql 檔案
   ```

2. **啟用 Row Level Security (RLS) 政策**
   - Schema 已包含必要的 RLS 政策
   - 確認所有政策都已啟用

3. **測試連接**
   - 部署後測試 API endpoints
   - 檢查是否能正常讀寫資料

## 疑難排解

### 建置失敗

- 檢查環境變數是否正確設定
- 確認 `package.json` 中的 scripts 正確
- 查看 Zeabur 建置日誌了解錯誤訊息

### 執行時錯誤

- 檢查瀏覽器 Console 錯誤訊息
- 確認 Supabase 連線是否正常
- 檢查 API routes 是否正確運作

### 環境變數問題

- 環境變數必須以 `NEXT_PUBLIC_` 開頭才能在客戶端存取
- 修改環境變數後需要重新部署

## 監控與日誌

- 在 Zeabur Dashboard 中查看應用程式日誌
- 監控應用程式效能與資源使用狀況
- 設定告警通知

## 成本

- Zeabur 提供免費額度
- 查看 [Zeabur 定價](https://zeabur.com/pricing) 了解詳情
- 監控用量避免超出免費額度

## 持續部署

Zeabur 會自動偵測 Git repository 的變更：

1. Push 程式碼到 main/master 分支
2. Zeabur 自動觸發建置
3. 建置成功後自動部署新版本

## 備份與還原

建議定期備份：
- Supabase 資料庫資料
- 環境變數設定
- 專案配置

## 需要協助？

- [Zeabur 文檔](https://zeabur.com/docs)
- [Zeabur Discord](https://discord.gg/zeabur)
- [Next.js 文檔](https://nextjs.org/docs)
