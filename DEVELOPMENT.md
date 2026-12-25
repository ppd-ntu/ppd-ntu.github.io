# P²D｜政治、政策與資料研究群

為 [ppd-ntu](https://github.com/ppd-ntu) 準備的中英雙語官網初版。使用 HTML、CSS 與 JavaScript，無套件依賴或建置步驟。

網站包含研究群簡介、四個研究主題的版型、成員研究選摘、七位成員與圓形照片及個人網站連結。四個研究主題已依提供的研究計畫整理；首頁明確說明是以臺大國發所為基地的非正式研究群。目前隱藏初稿提示；如需內部檢閱，可將 preview 設為 true。

## 本機預覽

直接以瀏覽器開啟 `website/index.html`，或在此資料夾執行：

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory website
```

再開啟 `http://127.0.0.1:8080`。

## 更新內容

中文內容修改 `website/site-content.js`，英文內容修改 `website/site-content.en.js`。網站以 `?lang=en` 切換英文，預設顯示繁體中文：

- `heroIntro`、`aboutDescription`、`aboutNote`：首頁與簡介。
- `topics`：研究主題，每筆包含 `title`、`description`，可加 `question`、`methods`。`pending: true` 為待補狀態。
- `research`：真實成果或消息，每筆包含 `type`、`title`、`description`、`url`。
- `members`：成員，每筆包含 `name`、`englishName`、`group`、`role`、`interests`、`url`。
- `contact`：聯絡說明、按鈕文字與網址，支援 `mailto:`。
- `preview`：正式資料確認後改為 `false`，隱藏初稿提示。

主標題及區塊標題位於 `website/index.html`；基本樣式位於 `website/styles.css`，圓形照片位於 `website/portraits.css`，品牌與參考版型位於 `website/brand-theme.css`。顯示文字不會插入原始 HTML；外部連結僅允許 HTTP、HTTPS 與 mailto。

品牌 Logo 與圖示使用使用者提供的 P²D Brand Kit 原始素材；未重畫或改色。網站使用系統字體及本地 SVG，不需 API 金鑰，也不載入外部字體、追蹤碼或遠端程式庫。

## 內容來源與狀態

研究主題摘要來自使用者提供的研究計畫與方法規劃文件。網站以研究問題與規劃中的方法呈現，未宣稱計畫已獲補助或已完成。原始申請書、個人聯絡資料、預算及內部研究細節均未放入網站。

成員名單與分組由使用者提供，研究簡介依各人的公開個人網站整理。Li Tang 的姓名依使用者提供的團隊截圖與個人網站。Slava Jankin 的單位依使用者指定列為英國 ESRC。公開成果連結至出版社頁面。

詳見 `CONTENT-SOURCES.md`。

## GitHub 與部署

建議新官網庫命名為 `ppd-ntu.github.io`。目前只完成本機檔案，尚未建立遠端庫、推送或部署；現有 GitHub 連線尚未取得 `ppd-ntu` 存取權。

取得目標庫存取權後，將本資料夾的檔案放入該庫，保留 `.github/workflows/pages.yml`。在 Settings → Pages 將 Source 設為 GitHub Actions。推送 `main` 中的網站變更，或手動執行 Deploy PPD website，即可部署。既有庫若已設定 Pages，先沿用其部署設定。

部署流程只上傳 `website/`。請保留既有庫的其他檔案。

部署流程改編自 [GitHub 官方靜態網站範本](https://github.com/actions/starter-workflows/blob/main/pages/static.yml)。

## 驗證

已檢查 JavaScript 語法、本地素材、桌面與手機版及手機選單。GitHub Actions 需在推送並啟用 Pages 後才能驗證。
