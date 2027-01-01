# 真實對戰射擊遊戲 — GitHub Pages + Render 免費版部署包

手機多人射擊遊戲：最多 16 人、每隊 8 人，房間代碼＋密碼加入，
15 款槍（短槍／步槍／機槍各 5 款）、真實槍聲、爆頭一擊陣亡、
鏡頭人物偵測（必須準星落在偵測到的真人框內才命中扣血、落在頭部圈內爆頭；沒看到人開槍不扣血，躲在掩體後打不到）、
同隊即時語音（戶外各自用行動數據也能通，直連不到自動走伺服器中繼）、
全螢幕按鈕（首頁／大廳／戰鬥畫面都有，隱藏瀏覽器工具列；不支援的手機
會提示改用「加入主畫面」從主畫面全畫面開啟）。

## 架構

| 部分 | 放哪裡 | 資料夾 |
| --- | --- | --- |
| 遊戲前端（靜態網頁） | GitHub Pages | `docs/`（已預先 build 好，可直接發布） |
| 房間／連線／語音伺服器 | Render 免費版 | `server/`（零依賴 Node 程式） |
| 前端原始碼（要改遊戲時） | — | `frontend/`（Vite + React，build 輸出到 `docs/`） |

Render 免費版的特性（已在遊戲裡處理好）：

- 閒置 15 分鐘伺服器會睡著，**第一個人開房要等約 1 分鐘喚醒**
  （按鈕會顯示「連線中…（伺服器睡著時首次約等 1 分鐘）」，不要重複按）。
- 喚醒後只要有人在玩，前端每 1.2 秒輪詢一次，伺服器不會睡著，
  後面加入的人不用等。
- 房間資料放在伺服器記憶體，睡著後房間消失——約好時間開打即可，
  不需要永久保存。免費額度每月 750 小時，朋友約玩綽綽有餘。

## 部署步驟（照順序做，大約 10 分鐘）

### 1. 把整個資料夾推上 GitHub

建一個新的公開 repo（例如 `zhen-shi-dui-zhan-she-ji-you-xi`），
把這個資料夾的全部內容推上去（`render.yaml`、`server/`、`docs/`、`frontend/`）。

### 2. 在 Render 建立伺服器

1. 到 https://render.com 用 GitHub 帳號登入（免費，不用信用卡）。
2. 右上角 **New +** → **Blueprint**。
3. 連結剛才的 repo，Render 會讀根目錄的 `render.yaml` 自動設定好
   （免費方案、Node、健康檢查 `/healthz`），按 **Apply**。
4. 等部署完成（第一次約 2–3 分鐘），記下服務網址，
   形如 `https://zhen-shi-dui-zhan-she-ji-you-xi.onrender.com`。
5. 打開 `你的Render網址/healthz`，看到 `{"ok":true,...}` 就是活著。

> 如果服務名稱被別人用掉，Render 會給你一個帶亂碼後綴的網址，
> 以下一步填的網址為準即可。

### 3. 把伺服器網址填進前端

編輯 `docs/config.js`（GitHub 網頁上直接改也可以），把網址換成你的：

```js
window.GAME_SERVER_URL = "https://你的服務.onrender.com";
```

同時把 `frontend/public/config.js` 也改成一樣（之後重新 build 才不會被蓋掉）。
改完 commit 推上 GitHub。不用重新 build 前端。

### 4. 開啟 GitHub Pages

1. repo 頁面 → **Settings** → **Pages**。
2. Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/docs`，Save。
3. 等 1–2 分鐘，遊戲網址就是
   `https://你的帳號.github.io/你的repo名/`。

把這個網址分享給朋友：房主建立房間，把「房間代碼＋密碼」告訴大家，
大家同時輸入加入。相機、麥克風、定位、陀螺儀都需要 https，
GitHub Pages 本身就是 https，所以這些功能在公開版都能正常授權。

## 測試清單

1. 手機打開 Pages 網址 → 建立房間（第一次可能等約 1 分鐘喚醒伺服器）。
2. 第二支手機（用行動數據、不要同一個 Wi-Fi）輸入代碼＋密碼加入對面隊伍。
3. 兩邊選槍按 OK → 倒數 5 秒開戰 → 橫放、鏡頭對著對方，確認畫面框出人、
   準星對到身體變橘、對到頭部變紅，開火後對方血量有扣（爆頭直接陣亡）。
   一個人也能先進單人練習，把鏡頭對著真人驗證偵測鎖定。
4. 大廳開啟「隊伍語音」允許麥克風，同隊兩人確認聽得到、敵隊聽不到。
5. 單人練習模式不用伺服器，隨時可玩。

## 之後要改遊戲

```bash
cd frontend
npm install
npm run dev     # 本地開發（config.js 指到 Render，或加 ?server=http://localhost:10000）
npm run build   # 輸出到 ../docs，推上 GitHub 後 Pages 自動更新
```

伺服器本地測試：

```bash
cd server
npm start       # 預設 port 10000，可用 PORT 環境變數改
```

## 安全與限制

- 房間密碼只用來擋陌生人亂入，雜湊後存記憶體；不要用重要帳號的密碼。
- 伺服器預設接受任何來源（`ALLOWED_ORIGINS=*`）方便測試；上線穩定後，
  可在 Render 的 Environment 把 `ALLOWED_ORIGINS` 改成
  `https://你的帳號.github.io`，只放行自己的前端。
- 玩家只能看到自己的血量，別人的血量在伺服器端就遮住；語音只通同隊。
- 人物偵測用 Google MediaPipe Pose Landmarker（lite）在手機本機運作，
  影像不上傳；模型第一次進房間時背景下載（之後瀏覽器快取），需要網路。
  偵測分不清敵我與身分：打中哪位敵人由 GPS 方向輔助分辨，人多時靠衣服
  顏色認隊友。偵測載入失敗會自動退回 GPS＋羅盤判定，畫面上方有狀態顯示。
- 安全第一：不要邊跑邊看螢幕、避開馬路與樓梯，玩之前先講好場地範圍。

槍聲錄音：The Free Firearm Sound Library（CC0 公共領域）。
