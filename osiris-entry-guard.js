/* オシリスの復活: QR入口ガード
   index.html の <head> の最初のスクリプトとして読み込むこと。 */
(function () {
  'use strict';
  var KEY = 'osiris_game_started_v1';
  var u = new URL(window.location.href);
  var entry = u.searchParams.get('osiris_entry') === 'begin';
  var storageOK = true;
  try {
    // 特別な開始用QRだけが参加フラグを付けられる。
    if (entry) localStorage.setItem(KEY, 'yes');
    storageOK = localStorage.getItem(KEY) === 'yes';
  } catch (err) { storageOK = false; }

  if (entry && storageOK) {
    // 既存のゲームは通常の URL で起動する。余分なパラメーターだけ取り除く。
    u.searchParams.delete('osiris_entry');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    return;
  }
  if (storageOK) return;

  // 参加前は元のゲーム本体の JS に処理させず、案内だけを表示する。
  // index.html と同じ階層に置く qr-notice.html へ移動。
  var notice = new URL('./qr-notice.html', u.href);
  window.location.replace(notice.href);
  window.stop();
})();
