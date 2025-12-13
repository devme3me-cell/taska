# 🚀 快速部署到 Zeabur

## 步驟 1: 推送到 GitHub

### 1.1 在 GitHub 創建新 Repository

1. 前往 [GitHub](https://github.com) 並登入
2. 點擊右上角的 **+** > **New repository**
3. 輸入 repository 名稱（例如：`sun-task-clone`）
4. 選擇 **Public** 或 **Private**
5. **不要**勾選 "Add a README file"（我們已經有了）
6. 點擊 **Create repository**

### 1.2 推送程式碼

複製 GitHub 顯示的命令，在終端機中執行：

```bash
cd sun-task-clone

# 添加 GitHub remote（替換成你的 repository URL）
git remote add origin https://github.com/你的用戶名/sun-task-clone.git

# 推送程式碼
git branch -M main
git push -u origin main
```

## 步驟 2: 部署到 Zeabur

### 2.1 創建 Zeabur 專案

1. 前往 [Zeabur Dashboard](https://dash.zeabur.com)
2. 點擊 **Create New Project**
3. 輸入專案名稱（例如：`Sun Task Clone`）
4. 點擊 **Create**

### 2.2 從 GitHub 部署

1. 在專案頁面點擊 **Add Service**
2. 選擇 **Git**
3. 選擇 **GitHub**（如果還沒授權，會要求你授權 Zeabur 存取 GitHub）
4. 選擇你剛才創建的 repository（`sun-task-clone`）
5. 選擇 branch（通常是 `main`）
6. 點擊 **Deploy**

### 2.3 設定環境變數

**重要！** 部署會失敗直到你設定環境變數。

1. 在服務頁面點擊 **Environment Variables**
2. 添加以下變數：

```env
NEXT_PUBLIC_SUPABASE_URL=你的Supabase專案URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的Supabase匿名金鑰
```

3. 點擊 **Save**
4. 服務會自動重新部署

### 2.4 取得你的 Supabase 憑證

如果你還沒有 Supabase 專案：

1. 前往 [Supabase](https://supabase.com)
2. 點擊 **Start your project**
3. 創建新專案
4. 等待專案初始化完成
5. 前往 **Settings** > **API**
6. 複製：
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2.5 設定 Supabase 資料庫

1. 在 Supabase Dashboard，前往 **SQL Editor**
2. 點擊 **New query**
3. 複製 `supabase-schema.sql` 的內容並貼上
4. 點擊 **Run** 執行 SQL
5. 確認 tables 已成功創建（前往 **Table Editor** 查看）

## 步驟 3: 驗證部署

### 3.1 檢查部署狀態

1. 在 Zeabur 查看部署日誌
2. 等待建置完成（通常 2-5 分鐘）
3. 建置成功後會顯示綠色勾勾 ✓

### 3.2 獲取 URL

1. 在服務頁面點擊 **Domains**
2. Zeabur 會自動提供一個 `.zeabur.app` 域名
3. 點擊域名訪問你的應用程式

### 3.3 測試功能

1. **測試首頁**：確認頁面正常載入
2. **測試管理後台**：
   - 點擊右上角「管理後台」
   - 使用預設帳密登入（見 `src/app/admin/page.tsx`）
   - 創建一個測試任務
3. **測試申請流程**：
   - 回到首頁
   - 輸入帳號
   - 選擇任務
   - 上傳照片
   - 提交申請
4. **確認資料儲存**：
   - 回到管理後台
   - 查看是否有申請記錄

## 步驟 4: 綁定自訂域名（可選）

1. 在 Zeabur 服務頁面點擊 **Domains**
2. 點擊 **Add Custom Domain**
3. 輸入你的域名（例如：`task.yourdomain.com`）
4. 前往你的 DNS 服務商（如 Cloudflare, Namecheap 等）
5. 添加 CNAME 記錄：
   ```
   名稱: task (或你的子域名)
   類型: CNAME
   值: [Zeabur 提供的 CNAME 目標]
   ```
6. 等待 DNS 生效（可能需要幾分鐘到幾小時）

## 常見問題

### ❌ 建置失敗

**解決方案：**
- 檢查環境變數是否正確設定
- 查看 Zeabur 建置日誌找出錯誤
- 確認所有依賴都在 `package.json` 中

### ❌ 無法連接資料庫

**解決方案：**
- 確認 Supabase URL 和金鑰正確
- 確認環境變數名稱完全正確（包括 `NEXT_PUBLIC_` 前綴）
- 檢查 Supabase 專案狀態

### ❌ 404 錯誤

**解決方案：**
- 等待部署完全完成
- 清除瀏覽器快取
- 檢查 Zeabur 服務狀態

### ❌ 圖片上傳失敗

**解決方案：**
- 檢查圖片大小（應小於 10MB）
- 檢查網路連線
- 查看瀏覽器 Console 錯誤訊息

## 更新部署

當你修改程式碼並想更新部署：

```bash
cd sun-task-clone
git add .
git commit -m "你的更新說明"
git push
```

Zeabur 會自動偵測更新並重新部署！

## 監控與維護

- 📊 在 Zeabur Dashboard 查看應用程式狀態
- 📝 查看即時日誌診斷問題
- 💰 監控資源使用避免超出免費額度

## 需要協助？

- 📚 [完整部署文檔](./ZEABUR_DEPLOYMENT.md)
- 🌐 [Zeabur 官方文檔](https://zeabur.com/docs)
- 💬 [Zeabur Discord 社群](https://discord.gg/zeabur)

---

**恭喜！🎉** 你的應用程式現在已經在 Zeabur 上運行了！
