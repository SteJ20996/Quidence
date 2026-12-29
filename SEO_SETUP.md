# Quidence 搜尋引擎設定

正式主站是 `https://www.quidence.com`，只有英文。這份說明分兩部分：網站已經做好的設定，以及需要你用自己的帳號完成的步驟。內容在 2026-12-25 對照程式、線上回應和 Google 官方文件核對過。

## 需要你完成的步驟

### 1. Google Search Console

1. 開啟 https://search.google.com/search-console ，登入你自己的 Google 帳號。
2. 如果已經有 `quidence.com` 這個資源，直接用它，跳到第 6 步。沒有的話，選 **Add property → Domain**，填 `quidence.com`，不要加 `https://` 或 `www`。
3. Google 偵測到網域由 Cloudflare 管理時，畫面會直接請你登入 Cloudflare 並授權。照著做，Google 會自己加上 TXT 紀錄，不用找 TXT 值，可以跳過第 4 步。沒有出現這個畫面的話，複製 Google 給你的 TXT 值；有時給的是 CNAME，照畫面上的類型做。
4. 在 Cloudflare 開啟 `quidence.com` → DNS → Records → Add record。Type 選 `TXT`，Name 填 `@`，Content 貼上完整的 `google-site-verification=...`，TTL 用 Auto。其他 DNS 紀錄都不要動。
5. 回到 Search Console 按 **Verify**。新紀錄可能要兩三天才生效，失敗的話晚點再按。驗證成功後，這筆紀錄要一直留著，刪掉就會失去驗證。
6. 在 **Sitemaps** 提交 `https://www.quidence.com/sitemap.xml`。網頁的網址不要填在這裡，這一欄只收 sitemap 檔案。
7. 在最上方的 **URL Inspection** 逐一貼上下面的網址，按 **Test live URL** 檢查，再按 **Request indexing**：
   - `https://www.quidence.com/`
   - `https://www.quidence.com/handouts/calculus/`
   - `https://www.quidence.com/handouts/statistics/`
   - `https://www.quidence.com/handouts/linear-algebra/`
   - 六個主題頁，例如 `https://www.quidence.com/handouts/linear-algebra/gram-schmidt/`。網址都在 sitemap 裡，路徑比講義頁多一層。

   測試結果應該是：網頁可以存取、沒有 `noindex`，而且渲染後的 HTML 裡，canonical 就是同一個網址。
8. 再檢查 `https://www.quidence.com/reports/`。這一頁應該顯示被 `noindex` 排除，這是正確的，不要要求收錄。

每天能檢查和要求收錄的網址有上限，所以只挑重要的頁面，其餘交給 sitemap。同一個網址重複要求不會比較快。

### 2. Cloudflare：把 http 轉到 https

**已完成。** 站主在 2026-12-25 打開了 Cloudflare 的 **Always Use HTTPS**（SSL/TLS → Edge Certificates）。同一天測試過：`http://www.quidence.com` 的頁面會轉到同一個網址的 `https` 版本，路徑和參數都保留。這個設定要一直開著。

學習紀錄存在瀏覽器裡，`http` 和 `https` 各存一份。以前用 `http://www.quidence.com` 作答的人，現在看不到那邊的紀錄。紀錄沒有被刪除，但也沒辦法從網站匯出。

`.org` 和 `.app` 兩個網域不在這份設定的範圍內，不要替它們加上永久轉址。

## 網站已經做好的設定

- **`robots.txt`：** 允許檢索公開頁面和它們的 CSS、JS，列出 sitemap，禁止檢索 `/api/`。
- **`sitemap.xml`：** 列出首頁、各課程、三個講義頁、六個主題頁、Intuition Lab、跨科專題、賽局理論專題和資料使用說明，目前 35 個網址。清單由 `assets/seo-config.js` 產生，新增公開頁面時改那裡。
- **標題和描述：** 每頁都有自己的英文標題和描述，直接寫在 HTML 裡。
- **canonical：** 每頁只有一個標準網址，會去掉 `?lang=`、版本號、追蹤參數和 `#` 後面的部分，只在活動頁保留有效的 `module` 參數。網址固定的頁面直接寫在 HTML 裡，活動頁的標準網址要看 `module` 參數，所以由 JavaScript 加上。舊的 `?lang=es` 連結仍然顯示英文，標準網址是不帶參數的那一頁。
- **課程頁的大標題：** 科目名稱和標語在同一個 `<h1>` 裡，看起來跟原本一樣。
- **主題頁：** 每頁只講一個主題，有說明、完整例題、附答案的練習題，並連到講義和互動工具。內容和公式都在 HTML 裡，不用執行 JavaScript 就讀得到。
- **不收錄的頁面：** `/account/`、`/records/`、`/reports/` 在 HTML 和 `X-Robots-Tag` 回應標頭裡都標了 `noindex`。`robots.txt` 沒有擋這三頁，因為 Google 要讀得到頁面，才看得到 `noindex`。活動頁沒有帶有效的 `module` 時，也會標 `noindex`。
- **講義 PDF：** Google 可以收錄 PDF。PDF 沒有列在 sitemap，由講義頁連過去；每課的連結都寫出課名。
- **不做的事：** 沒有第三方追蹤程式，不讀取學生的答案，也不會改動存在瀏覽器裡的紀錄。

`noindex` 只是請搜尋引擎不要收錄，不能用來保護隱私。

## 目前的限制

- **主題頁只有六個，是試驗。** 先看兩三個月的曝光和點擊，再決定要不要增加。一次大量產生內容相近的頁面，可能違反 Google 的垃圾內容政策。
- **14 個線性代數 PDF 的檔案屬性裡沒有標題。** 搜尋結果可能會用別的文字當標題。PDF 照原檔複製，要改的話要在講義庫裡改。
- **提交不等於收錄。** Google 說檢索可能要幾天到幾週，而且 sitemap 和 Request indexing 都不保證收錄或排名。

## 修改頁面以後

改了標題、描述或新增頁面後，依序執行：

```bash
npm run build:seo
npm run version:activities
npm run build:seo
npm test
rm -rf static-release && npm run build:static
```

第二次 `build:seo` 是確認用的，應該顯示 `"changed":0`。SEO 檔案過期時，`build:static` 會停下來。改的是講義頁的話，先執行 `node scripts/build-handouts.cjs`。改的是主題頁的話，內容在 `content/topics/`，先執行 `node scripts/build-topics.cjs`，再執行 `node scripts/build-source-ledger.cjs`。

合併進 `main` 以後，Cloudflare 會自動建置並部署，不用手動上傳。

## 之後怎麼看成效

每隔幾週看一次：

- **Page indexing：** 哪些頁面已經收錄，沒收錄的原因是什麼。
- **Performance：** 曝光、點擊和搜尋詞。可以用網址篩選 `/handouts/`，單獨看講義頁和主題頁。

早期曝光少，不代表設定有錯。先確認頁面有沒有被收錄，再決定要不要補內容。

## 官方文件

- [驗證網站擁有權](https://support.google.com/webmasters/answer/9008080)
- [Sitemaps 報告](https://support.google.com/webmasters/answer/7451001)
- [URL Inspection](https://support.google.com/webmasters/answer/9012289)
- [要求 Google 重新檢索](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [JavaScript 網頁的基本設定](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google 搜尋的垃圾內容政策](https://developers.google.com/search/docs/essentials/spam-policies)
- [可以收錄的檔案類型](https://developers.google.com/search/docs/crawling-indexing/indexable-file-types)
- [Cloudflare：Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/)
