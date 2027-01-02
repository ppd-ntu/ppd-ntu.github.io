# P²D 手冊版本頁維護

官網的 `website/handbook.html` 提供 PDF 下載與版本紀錄。手冊全文的唯一編輯來源是 `Dropbox/Apps/Overleaf/PPD-Handbook/ppd-handbook-zh.tex` 與同資料夾內的 `ppd-handbook-en.tex`。

`website/handbook-releases.json` 只記錄公開發行資料：版本、日期、中英文 PDF 路徑、頁數、SHA-256 與雙語更新說明。它不包含手冊全文，也不產生或覆蓋 TeX。

## 固定改版約定

同一輪校稿與小幅修改集中在同一份工作稿，未發行前沿用同一個擬定版號，不因每則修改另行升版或發布。持續校稿時先更新中英文工作稿與預覽，等使用者表示本輪完成或要求上線後，再整批發行一次；已明確授權的整批發行不重複要求確認。

正式發行時，一起更新 Handbook 分頁、中英文 PDF、版本資料與雙語更新說明。兩份 PDF 使用同一版號與日期；頁數及 SHA-256 各自記錄。

覆蓋最新版前，先封存已公開的兩份原始 PDF；全部歷史版本及發行紀錄保留，不重編、覆寫或刪除舊版。正式發行包含檢查、提交、推送，以及確認 GitHub Pages 和正式下載的完整流程。單純存檔或 Dropbox 同步不會自行觸發發布。

## 發行下一版

1. 先讀手冊資料夾內的 `AGENTS.md`、`README.md` 與本機 Git 差異，保留手動修改。直接編輯中英文 TeX，同步版本、日期與相應內容。
2. 按手冊專案的操作方式，以 XeLaTeX 編譯兩份 PDF。檢查全文、十個章節、成員照片／卡片／連結、UCD 致謝與引用、三處來源頁碼連結、目錄跳轉、書籤及版面裁切，並記錄頁數與 SHA-256。檢視中英文的封面、內頁及新增段落。
3. **覆蓋目前 PDF 前先封存上一版。** 把官網目前公開的兩份 PDF 複製到 `website/files/handbook/v<上一版>/ppd-handbook-zh.pdf` 與 `ppd-handbook-en.pdf`。封存檔固定不再覆寫，核對雜湊與上一版發行紀錄一致。
4. 把通過檢查的新 PDF 放入 `website/files/ppd-handbook-zh.pdf` 與 `ppd-handbook-en.pdf`。
5. 更新 `handbook-releases.json`：把上一版的兩個路徑改為封存路徑；在 `releases` 最前面新增新版本，填入實際日期、頁數、完整 SHA-256 及中英文更新說明，並更新 `latest`。所有已發行版本都保留。
6. 同步更新 `handbook.html` 的靜態最新版本、日期、頁數、更新說明、下載網址與舊版列表。這些內容讓 JavaScript 關閉或版本資料載入失敗時，仍能下載最新 PDF。更新 `handbook.js` 中英文備援日期、頁數及更新說明，使其對應同一版本。
7. 首頁只保留「成員工作手冊／Members’ Handbook」入口，連到版本頁；中英文 PDF 下載與快取參數在版本頁更新，不重新加入首頁直接 PDF 連結。
8. 更新快取參數，順序如下：`handbook-releases.json` 的 SHA-256 前十碼放入 `handbook.js` 的 fetch URL；再把 `handbook.js`、`handbook.css` 的 SHA-256 前十碼放入 `handbook.html`。若修改 `app.js`，更新首頁對應 `?v=`；首頁也載入 `handbook.css`，其參數同樣要更新。修改其他已載入資源時也依既有專案規範更新。
9. 執行 `node --check website/app.js`、`node --check website/handbook.js`、`git diff --check`。在中英文桌面與手機檢查首頁手冊選單、版本頁、語言切換、最新與封存 PDF 下載、頁面水平溢出；另以關閉 JavaScript 的瀏覽器確認最新下載仍可用。下載檔應與本機最終 PDF 雜湊相同。
10. 只提交本次相關網站檔案與 PDF，依上列固定改版約定 commit／push。確認 GitHub Pages 工作成功後，檢查公開首頁及版本頁、下載最新與封存 PDF，核對頁數與 SHA-256。

網站發行與 Overleaf 線上同步分別核實。公開頁面不放私人 Overleaf 編輯連結；本機 PDF 編譯成功不代表 Overleaf 線上已同步。

## 目前公開檔案

- 最新：`website/files/ppd-handbook-zh.pdf`、`website/files/ppd-handbook-en.pdf`。
- 歷史版本：`website/files/handbook/v<版本>/ppd-handbook-zh.pdf`、`ppd-handbook-en.pdf`，完整索引以 `handbook-releases.json` 為準。
- 版本資料：`website/handbook-releases.json`。
- 版本頁：`website/handbook.html`、`website/handbook.js`、`website/handbook.css`。

首頁桌面及手機選單均連到版本頁；首頁中英文切換會保留對應語言的版本頁入口。版本頁的全文仍由 PDF 提供，沒有恢復舊手冊全文 HTML 或 JSON 匯出流程。

首頁自介下只保留「成員工作手冊／Members’ Handbook」入口，連到版本頁；中英文 PDF 的直接下載連結放在版本頁，不放回首頁。

版本頁的最新與封存 PDF 連結均以新分頁直接閱讀（`target="_blank"`、`rel="noopener noreferrer"`），不加強制下載屬性。首頁維持連到版本頁。
