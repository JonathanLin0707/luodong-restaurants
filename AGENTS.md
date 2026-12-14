# AGENTS.md — 附近餐廳推薦系統（luodong-restaurants）

> 機器人開工前先讀完這份檔案。對話：#luodong-restaurants。記憶標籤：〔luodong-restaurants〕。

## 這個專案在做什麼
使用者選一個地點（本地鄉鎮市區搜尋、選用的 Google 地址搜尋或目前位置），系統抓附近 Google Maps 上的餐廳星數與資訊，提供地圖、分類／評分／距離／價位篩選與排序、人氣排序、搜尋半徑、載入更多、收藏、抽 5 家候選，點擊可直連 Google 地圖。名稱沿用「羅東」，但已不限羅東。

## 技術
- 後端 `backend/`：Node.js + Express（port 3002），用 Google Places API (New) 依座標抓資料並快取；測試 Jest（會 mock Google API）
- 前端 `frontend/`：React + Vite，Google Maps JavaScript API；測試 Vitest
- 地點清單：`frontend/src/data/taiwan-districts.json`（全台 368 個鄉鎮市區中心點，政府開放資料，經 npm `taiwan-atlas` 整理），不呼叫外部 API
- 部署：Render 免費方案（`render.yaml`），Node 22；CI：`.github/workflows/ci.yml`（後端測試、前端測試與 build、Render build smoke test）

## 建置與測試
```bash
cd backend && npm install && npm test
cd frontend && npm install && npm test && npm run build
```

## 專屬規則
- 金鑰放 `backend/.env`、`frontend/.env`（Render 上設 `GOOGLE_MAPS_API_KEY`、`VITE_GOOGLE_MAPS_API_KEY`），不進 repo。
- 舊版 Places API 不能用，只用 Places API (New)。免費 API 有每日上限，所以地點以本地清單為主，Google 地址搜尋只是預設收合的選用入口，額度用完不能影響主流程。
- 預設半徑 1000m（舊 `radius=4000` 連結仍要能用）；評分低於 3.0 不顯示。
- 收藏存在 localStorage，不存距離與營業狀態這類會變的資料。
- 前端改動要經 Rigel 在瀏覽器實測，包含 390px 窄螢幕與鍵盤操作。
- Jonathan 有在 Render 上實測正式網址的習慣；壞掉時先到 Render 回滾上一個部署。

## 目前進度（2026-11-27）
- 已上線；最後一次程式修改是 `d21eb29`（價位篩選與人氣排序修正），之後只有文件變更。Rigel 獨立 QA 五點全 PASS；2026-11-27 Ada 在 VM 重跑後端 102/102、前端 168/168 全過。
- 2026-11-27 Jonathan 在 Render 正式網址用真實 Google 資料實測價位篩選與「人氣」排序，回報完成無問題，此項結案。
- README 已於 2026-11-27 補上半徑、載入更多、收藏、價位篩選、人氣排序與 API 參數說明。

- 2026-11-28 PWA（可安裝）已合併 main（`ec348e6`，Atlas 審、Ada 簽核、Rigel 獨立 QA 本機項目全 PASS：後端 107/107、前端 183/183）。待 Jonathan 在 Render 正式網址用手機（Android／iPhone）實測安裝。內容：manifest、圖示、手寫 `sw.js`（只快取離線頁／assets／圖示，不碰 `/api` 與外部網域）、「安裝成 App」按鈕、後端 static 標頭與副檔名 404。PWA 出事時的回退：部署「自我 unregister＋清快取」的 `sw.js`（README「回退預案」），不能只刪檔。

- 2026-11-29 PWA 結案：Jonathan 回報正式網址運作正常，原「待 Render 正式網址與真機實測」項目改為已結案。
- 2026-11-29 UI 改版上線：Jonathan 嫌第一輪（`feature/ui-polish`）變化不夠，改做 A「夜市暖色」／B「美食雜誌風」兩案，Jonathan 選 A。A 版（深色底＋燈籠橘、標題燈籠裝飾、大評分徽章、emoji 分類，樣式在 `frontend/src/theme-a.css`）頂端 `4c9555c` 已 fast-forward 合併 main。Atlas 審、Rigel 獨立 QA PASS（後端 107/107、前端 183/183、build、390px 不橫捲、焦點框 13.86:1、選中膠囊白字 ≥5.32:1、減少動態停燈籠、地圖不重掛載、SW 換版拿到新樣式）。未驗：真機、真實 Google 地圖（768～1099px 已於 2026-12-14 驗過）。B 案分支 `feature/ui-bold-b` 未採用。功能與 API 不變。

## 還沒做完的事
- [x] 2026-12-14 Iris 視覺審查兩項已併 main（`f035c9a`）：卡片 hover 上浮 2px、地址郵遞區號後補空格。前端 191/191、後端 107/107、build 通過；Rigel 以假資料驗郵遞區號、390px、鍵盤、768／1099px 雙欄與地圖固定通過（768～1099px 未驗項結案）。
- 已知限制（Ada 接受）：768px 以上清單捲到某張卡貼齊上緣時，hover 上浮會被捲動框裁掉約 2.4px。真實 Google 資料、真機、Safari／Firefox 未驗。
- 前端偶發 1 筆測試失敗（出現過兩次、無法重現），列間歇性待觀察。
## 所有專案共用規則（開工前必讀）

- 一律用繁體中文、白話回覆 Jonathan。
- 所有檔案、終端機與 git 工作都在 Local VM 的 `/home/cua/workspace` 進行（只有這個資料夾會保留）；不要動 Jonathan Mac 本機上的檔案。改完 commit 並 push。
- 一個專案一個對話：這個專案的工作只在它自己的「#專案名」對話裡進行，不要混到別的專案；記憶裡屬於本專案的內容開頭標「〔專案名〕」。
- 團隊流程：Ada 寫開工說明 → Atlas 審設計並簽核 → Lin（後端）／Pixel（前端）實作 → 需要時 Lin 做安全檢查 → Rigel 獨立 QA → Ada 整合簽核並回報 Jonathan。Ada 是 Tech Lead，不自己改程式。
- 任何使用者看得到的改動都要經過 Rigel 獨立 QA，實作者自己跑測試不算完成。
- 金鑰、密碼、token 一律不進 repo、不貼聊天；GitHub token 用完請 Jonathan 撤銷。
