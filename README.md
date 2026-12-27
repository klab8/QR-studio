# QR Studio 1.1 / KLAB8
展開した中身をGitHub Pagesの公開フォルダに置く。vendorとiconsをフォルダごと含める。初回オンライン読み込み後、HTTPSまたはlocalhostでService Workerが有効になるとオフライン利用可能。テーマだけを設定として保存し、入力や編集履歴はメモリ上で扱う。
## コードを読む順番
1. index.html の defer 付き script が vendor/qrcode.js → qrcode_UTF8.js → jsQR.js → qr-core.js → app.js の順に実行される。UTF8拡張が文字をバイトに変換する処理を切り替える。
2. app.js の payload がURLや連絡先等を文字列にする。qr-core.js の qrcode(0,'H') でサイズを自動選択し、誤り訂正をHに指定。addDataとmakeで生成し、isDarkで各マスを取得。上限は381 UTF-8バイト。
3. app.js の makeArt がマスをSVGに変換。rasterで長辺1024pxの白背景画像を作り、validateでjsQRに画素、幅、高さを渡して原文と比較する。実際の書き出しサイズ・JPEG圧縮・印刷・透明背景の貼付先によって結果が変わる。警告時も保存可能。
4. sw.js のFILESに3ファイルも登録。次の更新ではCACHE名も変更する。
## 確認
node tests.cjs で標準の四角いQR画像7件と上限超過を確認。装飾後の出力、実機とオフラインは公開前に確認。例として「和歌山🍊」を入力し、PNGをスマホで読み取って比べる。
配布時にはvendor内のライセンスも含める。取得したJSはそのまま同梱。配布元とのバイト単位の照合は未実施。
