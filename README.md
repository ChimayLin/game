# 🎁 禮物分配小遊戲（v3.0 純 HTTP 版）

零外部套件、純靜態單檔 HTML，丟上 **GitHub Pages** 即可免費共用，完全不受企業防火牆擋 WebRTC／非 443 埠影響。

## 兩種純 HTTP 共用方式
1. **零設定網址分享（`#s=...`）**：點「🔗 複製分享盤面網址」，將完整自訂名單與目前盤面打包進網址，任何人打開看到的 100% 一致（支援現場共用螢幕或接力抽獎）。
2. **純 HTTP 即時多人房（Google Apps Script）**：將 [gas-backend.gs](gas-backend.gs) 貼到 [script.google.com](https://script.google.com) 部署為網頁應用程式（誰可以存取：所有人），將網址貼進遊戲「☁️ HTTP 多人同步」，即可透過標準 HTTPS GET/POST 每 1.5 秒自動同步，主持人關閉分頁房間也不會中斷。
