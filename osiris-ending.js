/* オシリス復活の旅：クリア演出。既存の進行・保存処理は変更しません。 */
(() => {
  'use strict';
  const init = () => {
    const victory = document.getElementById('victory');
    if (!victory || document.getElementById('osiris-ending-style')) return;
    const style = document.createElement('style');
    style.id = 'osiris-ending-style';
    style.textContent = `
      #osiris-ending {position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;overflow-y:auto;padding:16px;background:radial-gradient(circle at center,#60451ded,#080f18f5 78%);color:#fff0c8;font-family:system-ui,'Yu Gothic',sans-serif}
      #osiris-ending[hidden]{display:none!important}
      #osiris-ending .ending-card{position:relative;isolation:isolate;width:min(100%,440px);max-height:calc(100dvh - 32px);overflow-y:auto;padding:24px 19px 20px;text-align:center;border:2px solid #ffd77e;border-radius:20px;background:linear-gradient(150deg,#62431e,#1c2429 65%,#36220e);box-shadow:0 0 50px #eeb94f77;animation:osirisCardIn 1s ease-out both}
      #osiris-ending .ending-sparks{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1}
      #osiris-ending .spark{position:absolute;bottom:-12px;width:5px;height:5px;background:#fff1a0;border-radius:50%;box-shadow:0 0 12px 4px #ffd65c;animation:osirisSpark var(--duration) linear infinite;animation-delay:var(--delay);left:var(--left)}
      #osiris-ending .ending-art{width:min(53%,175px);height:auto;max-height:220px;object-fit:contain;filter:drop-shadow(0 0 13px #ffdf77);animation:osirisRise 2.5s ease-out both}
      #osiris-ending .ending-ornament{color:#ffe09a;letter-spacing:.3em}
      #osiris-ending h2{font-size:clamp(25px,7vw,35px);color:#ffe08a;margin:13px 0;text-shadow:0 0 22px #f6be54}
      #osiris-ending p{font-size:15px;line-height:1.85;margin:11px 0}
      #osiris-ending .ending-first{font-size:17px;font-weight:700;color:#fff4cd}
      #osiris-ending .ending-final{color:#ffe38a;font-weight:800;font-size:19px}
      #osiris-ending .ending-complete{margin-top:14px;border:1px solid #ddbc6b;padding:10px;border-radius:8px;background:#80602355;font-weight:800;letter-spacing:.1em}
      #osiris-ending button,#osiris-ending-replay{cursor:pointer;border:0;border-radius:11px;background:#f5d074;color:#251b0b;font-weight:800;padding:13px 16px;min-height:48px;font-size:16px}
      #osiris-ending button{width:100%;margin-top:17px}
      #osiris-ending button:focus-visible,#osiris-ending-replay:focus-visible{outline:3px solid #fff;outline-offset:3px}
      #osiris-ending-replay{display:block;margin:12px auto;width:100%;max-width:360px}
      @keyframes osirisCardIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
      @keyframes osirisRise{from{opacity:0;transform:translateY(22px);filter:brightness(2) drop-shadow(0 0 25px #fff)}to{opacity:1;transform:none;filter:drop-shadow(0 0 13px #ffdf77)}}
      @keyframes osirisSpark{from{transform:translateY(0);opacity:0}20%{opacity:1}to{transform:translateY(-520px);opacity:0}}
      @media(prefers-reduced-motion:reduce){#osiris-ending *,#osiris-ending *::before{animation:none!important}}
    `;
    document.head.appendChild(style);
    const overlay = document.createElement('section');
    overlay.id = 'osiris-ending';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby','osiris-ending-title');
    overlay.innerHTML = `<div class="ending-card">
      <div class="ending-sparks" aria-hidden="true"></div>
      <div class="ending-ornament" aria-hidden="true">✦ ◆ ✦</div>
      <p class="ending-first">14のかけらが、今ひとつになった……</p>
      <img class="ending-art" src="osiris.png" alt="復活したオシリスの姿">
      <h2 id="osiris-ending-title">✨ オシリス復活！ ✨</h2>
      <p>失われた14のかけらは、<br>ついにすべて集められた。</p>
      <p>あなたの勇気と知恵によって、<br>冥界の王オシリスは復活を遂げた。</p>
      <p>エジプトの大地に、再び希望の光が降り注ぐ。</p>
      <p class="ending-final">勇敢なる冒険者よ、ありがとう！</p>
      <div class="ending-complete">🏆 MISSION COMPLETE<br>オシリス復活の旅 達成！</div>
      <p>この画面を受付で見せよう！</p>
      <button type="button" id="osiris-ending-close">クリア画面に戻る ▶</button>
    </div>`;
    document.body.appendChild(overlay);
    const sparks = overlay.querySelector('.ending-sparks');
    for (let i=0;i<24;i++) {
      const span=document.createElement('span');
      span.className='spark';
      span.style.setProperty('--left', `${(i*41)%100}%`);
      span.style.setProperty('--duration', `${3+(i%5)*.65}s`);
      span.style.setProperty('--delay', `${-(i%8)*.55}s`);
      sparks.appendChild(span);
    }
    let lastFocus = null;
    const show = () => {
      if (overlay.hidden) {
        lastFocus=document.activeElement;
        overlay.hidden=false;
        document.body.style.overflow='hidden';
        overlay.querySelector('#osiris-ending-close').focus();
      }
    };
    const hide = () => {
      overlay.hidden=true;
      document.body.style.overflow='';
      if(lastFocus && lastFocus.isConnected && typeof lastFocus.focus==='function') lastFocus.focus();
    };
    overlay.querySelector('#osiris-ending-close').addEventListener('click', hide);
    overlay.addEventListener('keydown', e => {
      if (e.key==='Escape'){e.preventDefault();hide();}
      if (e.key==='Tab'){e.preventDefault();overlay.querySelector('#osiris-ending-close').focus();}
    });
    const replay=document.createElement('button');
    replay.type='button';
    replay.id='osiris-ending-replay';
    replay.textContent='✨ 復活の演出をもう一度見る';
    victory.after(replay);
    replay.hidden=victory.hidden;
    replay.addEventListener('click',show);
    // 既にクリア済みでページを開いた場合は自動再生せず、再生ボタンだけ出す。
    let previousWon=!victory.hidden;
    const observer=new MutationObserver(() => {
      const nowWon=!victory.hidden;
      replay.hidden=!nowWon;
      if(nowWon && !previousWon) show();
      if(!nowWon && !overlay.hidden) hide();
      previousWon=nowWon;
    });
    observer.observe(victory,{attributes:true,attributeFilter:['hidden']});
    // パーツQRから開いたときは、index.htmlの収集処理がこのスクリプトより先に実行される。
    // 14/14になっているパーツQR画面では演出を表示する。
    if (!victory.hidden && new URLSearchParams(location.search).has('part')) show();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
