/* オシリス復活の旅: リセットボタン追加用 */
(() => {
  'use strict';
  const KEY = 'osiris-reset-control';
  function addButton() {
    if (document.getElementById(KEY)) return;
    const section = document.createElement('section');
    section.id = KEY;
    section.setAttribute('aria-label', 'ゲームのやり直し');
    Object.assign(section.style, {
      maxWidth:'480px', margin:'24px auto', padding:'16px', textAlign:'center',
      background:'rgba(255,248,218,.94)', color:'#403019', border:'2px solid #bc9a48',
      borderRadius:'14px', boxSizing:'border-box', fontFamily:'system-ui,sans-serif'
    });
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '🔄 もう一度冒険する・最初からやり直す';
    Object.assign(button.style, { border:'0', borderRadius:'10px', padding:'14px 16px',
      background:'#795323', color:'white', fontSize:'16px', fontWeight:'bold',
      cursor:'pointer', width:'100%', minHeight:'48px' });
    const note = document.createElement('p');
    note.textContent = '14個の発見記録をリセットします。途中からでも最初に戻れます。';
    Object.assign(note.style,{fontSize:'13px',margin:'10px 0 0'});
    button.addEventListener('click', () => {
      if (!window.confirm('これまでに集めた14個のパーツを消して、最初から遊びますか？')) return;
      try {
        // 注意: 同じ github.io ドメインの他ページの localStorage も全消去します。
        window.localStorage.clear();
      } catch (error) {
        window.alert('保存記録を削除できませんでした。ブラウザの保存設定を確認してください。');
        return;
      }
      // ?part=xx を外して、QR取得直後にリセットした場合も再取得されないようにする。
      window.location.replace(window.location.origin + window.location.pathname);
    });
    section.append(button, note);
    document.body.appendChild(section);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton, {once:true});
  else addButton();
})();
