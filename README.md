# MKT WORLD — GitHub Pages / PWA版

1. GitHubで新規Publicリポジトリを作成（推奨名: `mkt-world`）。
2. ZIPを解凍し、`index.html` がリポジトリ直下になるように全ファイルをアップロードし、Commit changes。
3. Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save。
4. Pagesに表示されたHTTPS公開URL（例: `https://ユーザー名.github.io/mkt-world/`）を開く。
5. Android Chromeの︙ → ホーム画面に追加 → インストール（またはアプリをインストール）。iPhoneはSafariの共有 → ホーム画面に追加。

## 注意
- 初回はオンラインで開き、キャッシュが完了する必要があります。地図・外部フォントは通信が必要な場合があります。
- GPSはHTTPSと位置情報許可が必要です。画面ロックやバックグラウンドでの継続測位は保証されません。
- IndexedDBとlocalStorageの端末内二重保存です。端末やURLの変更、ブラウザデータ削除の前に MENU → 設定・保存 → JSONエクスポートでバックアップし、移行先でインポートしてください。運動中の未確定セッションは復元されません。
- MKT/MKWは模擬通貨です。実際のブロックチェーン取引、クラウド同期、対人ランキングは未実装です。
- 更新時は変更したファイルとともに `sw.js` の VERSION を変更してコミットしてください。利用中のアプリを閉じて再度開くと新バージョンが有効になります。
- GitHub Pagesは静的サイト配信です。Playストアへの公開とは異なります。
- `.nojekyll` は任意です。非表示の場合はアップロードしなくても通常動作します。
- `styles.css`: Tailwind CSS v4.1.10 (MIT)。ライセンスは TAILWIND-LICENSE.txt。
