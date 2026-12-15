# 115學年度 國中數學／理化錯題本與互動測驗 App（Windows + iOS IPA）

專為台灣 **115 學年度（108 課綱）** 國中七～九年級打造之離線優先數理錯題本與互動測驗系統。

- **精選固定題庫 202 題**：國中數學 101 題（七上～九下）＋國中理化 101 題（八上～九下），涵蓋 **翰林版 / 康軒版 / 南一版 / 三版通用** 段考題。
- **♾️ 無限動態出題引擎**：28 大數理計算出題模板，支援單次 20 / 30 / 50 題無限刷題不重複。
- **核心功能**：艾賓浩斯記憶排程（SRS）、弱點與錯因診斷、拍照收錄錯題、Apple Pencil 手寫計算草稿板、必背公式與互動驗算工具、A4 錯題考卷列印。

---

## 📱 下載 iOS `.ipa` 安裝檔

每次推送到 `main` 分支時，GitHub Actions 會自動使用 macOS + Xcode 編譯並打包最新 `.ipa`：

1. 開啟本專案的 **Releases** 頁面，下載 **`115MathScience.ipa`**（或由 **Actions → Build iOS IPA → Artifacts** 下載）。
2. 此 `.ipa` 為未簽署（Unsigned）原生 ARM64 iOS App，可使用以下任一工具安裝到 iPhone / iPad：
   - **AltStore / SideStore**（免費 Apple ID 即可自簽安裝）
   - **Sideloadly**（接電腦一鍵安裝）
   - **TrollStore**（支援裝置永久免簽安裝）

---

## 💻 Windows 桌面版啟動

```powershell
python main.py
```
或執行 `build_exe.bat` 打包為 Windows 獨立 `.exe` 執行檔。
