/* オシリス復活の旅: 導入ストーリー画面。開始ボタンを押した時だけ参加記録を保存する。 */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  // 開始用QRのみで導入を表示。パーツQRや主催者用テストでは割り込まない。
  if (params.get('osiris_entry') !== 'begin' || params.has('part') || params.has('demo')) return;
  const initialize = () => {
    if (document.getElementById('osiris-story-intro')) return;
    const style = document.createElement('style');
    style.textContent = `
      #osiris-story-intro { position:fixed; inset:0; z-index:2147483000; overflow-y:auto;
        display:flex; align-items:center; justify-content:center; padding:24px 14px;
        box-sizing:border-box; background:rgba(13,17,25,.94); color:#f9e8b9;
        font-family:system-ui,-apple-system,'Yu Gothic',sans-serif; }
      #osiris-story-intro .story-card { box-sizing:border-box; width:min(100%,440px);
        max-height:calc(100dvh - 48px); overflow-y:auto; text-align:center;
        border:2px solid #caa356; border-radius:18px; padding:28px 20px;
        background:linear-gradient(155deg,#493425,#1d2226 76%);box-shadow:0 0 35px #caa35655; }
      #osiris-story-intro h2 { font-size:clamp(23px,6vw,31px); margin:8px 0 24px; color:#ffdf86; }
      #osiris-story-intro .ornament { color:#e9c675; letter-spacing:.25em; }
      #osiris-story-intro p { line-height:2.1; font-size:clamp(16px,4.6vw,19px); margin:0 0 15px; }
      #osiris-story-intro .mission { margin:18px 0 24px; font-weight:bold; color:#ffe496; }
      #osiris-story-intro button { display:block; width:100%; min-height:55px; border:0;
        border-radius:12px; cursor:pointer; background:#e8bb59; color:#282010;
        font-weight:800; font-size:18px; }
      #osiris-story-intro button:focus-visible {outline:3px solid white; outline-offset:4px}
      @media (prefers-reduced-motion:no-preference) {
        #osiris-story-intro .story-card {animation:osirisStoryIn .45s ease-out both}
        @keyframes osirisStoryIn{from{opacity:0;transform:translateY(13px)}to{opacity:1;transform:none}}
      }
    `;
    const overlay = document.createElement('div');
    overlay.id = 'osiris-story-intro';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-labelledby','osiris-story-title');
    overlay.innerHTML = `
      <div class="story-card">
        <div class="ornament" aria-hidden="true">◆ ◇ ◆</div>
        <h2 id="osiris-story-title">オシリス復活の旅</h2>
        <p>かつてエジプトを治めていた<br>神オシリス。</p>
        <p>しかし、弟セトの陰謀によって<br>命を奪われてしまった。</p>
        <p>その身体は14個に分けられ、<br>あちこちに散らばってしまった……。</p>
        <p class="mission">さあ、14の身体のパーツを探し出し、<br>オシリスを復活させよう！</p>
        <button type="button" id="osiris-story-start">冒険を始める ▶</button>
      </div>`;
    document.head.appendChild(style);
    document.body.appendChild(overlay);
    const start = overlay.querySelector('#osiris-story-start');
    const previousFocus = document.activeElement;
    start.focus();
    start.addEventListener('click', () => {
      try {
        localStorage.setItem('osiris_game_started_v1','yes');
        if (localStorage.getItem('osiris_game_started_v1') !== 'yes') throw new Error('Cannot store start');
      } catch(e) {
        alert('このブラウザーでは開始記録を保存できません。通常のブラウザーで開き直してみてください。');
        return;
      }
      overlay.remove(); style.remove();
      // 開始パラメーターを除去して通常のゲーム画面へ。過去の収集記録は保持する。
      const url = new URL(location.href);
      url.searchParams.delete('osiris_entry');
      history.replaceState(history.state,'',url.pathname+url.search+url.hash);
      if (previousFocus && previousFocus.isConnected && typeof previousFocus.focus === 'function') previousFocus.focus();
    });
    overlay.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') event.preventDefault();
      if (event.key === 'Tab') {event.preventDefault();start.focus();}
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, {once:true});
  else initialize();
})();
