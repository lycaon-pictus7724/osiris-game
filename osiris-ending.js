/* オシリス復活の旅：エンディング演出 改良版 */
/* 既存のパーツ収集・セーブ機能は変更しません */

(() => {
  'use strict';

  const init = () => {

    const victory = document.getElementById('victory');

    if (!victory ||
        document.getElementById('osiris-ending-style')) return;

    const style = document.createElement('style');
    style.id = 'osiris-ending-style';

    style.textContent = `

      /* エンディング画面 */

      #osiris-ending {
        position: fixed;
        inset: 0;
        z-index: 999999;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        overflow-y: auto;
        padding: 16px;
        box-sizing: border-box;

        background:
          radial-gradient(
            circle at center,
            #60451ded,
            #080f18f5 78%
          );

        color: #fff0c8;
        font-family: system-ui, 'Yu Gothic', sans-serif;
      }

      #osiris-ending[hidden] {
        display: none !important;
      }

      /* エンディングカード */

      #osiris-ending .ending-card {
        position: relative;
        isolation: isolate;

        width: min(100%, 440px);
        margin: auto;
        padding: 24px 19px 20px;
        box-sizing: border-box;

        text-align: center;

        border: 2px solid #ffd77e;
        border-radius: 20px;

        background:
          linear-gradient(
            150deg,
            #62431e,
            #1c2429 65%,
            #36220e
          );

        box-shadow: 0 0 50px #eeb94f77;

        animation: osirisCardIn 1s ease-out both;
      }

      /* オシリスと後光 */

      #osiris-ending .ending-art-wrap {
        position: relative;

        width: min(100%, 290px);
        height: 265px;

        margin: 10px auto 20px;

        display: flex;
        align-items: center;
        justify-content: center;

        isolation: isolate;
      }

      /* 放射状の黄金の後光 */

      #osiris-ending .ending-art-wrap::before {
        content: "";

        position: absolute;
        width: 250px;
        height: 250px;

        border-radius: 50%;

        background:
          repeating-conic-gradient(
            from 0deg,
            #ffd65c88 0deg,
            #ffd65c22 8deg,
            transparent 16deg,
            transparent 24deg
          );

        filter: blur(3px);

        animation: osirisHaloRotate 35s linear infinite;

        z-index: -2;
        pointer-events: none;
      }

      /* 柔らかい黄金の光 */

      #osiris-ending .ending-art-wrap::after {
        content: "";

        position: absolute;

        width: 235px;
        height: 235px;

        border-radius: 50%;

        background:
          radial-gradient(
            circle,
            #fff5bbaa 0%,
            #ffd65c77 28%,
            #e5a62e33 55%,
            transparent 75%
          );

        filter: blur(12px);

        animation: osirisHaloPulse 4s ease-in-out infinite;

        z-index: -1;
        pointer-events: none;
      }

      /* オシリス本体 */

      #osiris-ending .ending-art {
        position: relative;

        width: auto;
        max-width: 90%;
        height: auto;
        max-height: 245px;

        object-fit: contain;

        filter:
          drop-shadow(0 0 8px #ffdf77)
          drop-shadow(0 0 18px #ffbf47);

        animation: osirisRise 2.5s ease-out both;

        z-index: 1;
      }

      /* 光の粒 */

      #osiris-ending .ending-sparks {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        z-index: -1;
      }

      #osiris-ending .spark {
        position: absolute;
        bottom: -12px;

        width: 5px;
        height: 5px;

        background: #fff1a0;
        border-radius: 50%;

        box-shadow: 0 0 12px 4px #ffd65c;

        animation:
          osirisSpark var(--duration) linear infinite;

        animation-delay: var(--delay);
        left: var(--left);
      }

      /* 装飾 */

      #osiris-ending .ending-ornament {
        color: #ffe09a;
        letter-spacing: .3em;
      }

      #osiris-ending h2 {
        font-size: clamp(25px, 7vw, 35px);
        color: #ffe08a;
        margin: 13px 0;

        text-shadow: 0 0 22px #f6be54;
      }

      #osiris-ending p {
        font-size: 15px;
        line-height: 1.85;
        margin: 11px 0;
      }

      #osiris-ending .ending-first {
        font-size: 17px;
        font-weight: 700;
        color: #fff4cd;
      }

      #osiris-ending .ending-final {
        color: #ffe38a;
        font-weight: 800;
        font-size: 19px;
      }

      #osiris-ending .ending-complete {
        margin-top: 14px;

        border: 1px solid #ddbc6b;
        padding: 10px;
        border-radius: 8px;

        background: #80602355;

        font-weight: 800;
        letter-spacing: .1em;
      }

      /* ボタン */

      #osiris-ending button,
      #osiris-ending-replay {
        cursor: pointer;

        border: 0;
        border-radius: 11px;

        background: #f5d074;
        color: #251b0b;

        font-weight: 800;

        padding: 13px 16px;
        min-height: 48px;
        font-size: 16px;
      }

      #osiris-ending button {
        width: 100%;
        margin-top: 17px;
      }

      #osiris-ending button:focus-visible,
      #osiris-ending-replay:focus-visible {
        outline: 3px solid #fff;
        outline-offset: 3px;
      }

      #osiris-ending-replay {
        display: block;
        margin: 12px auto;

        width: 100%;
        max-width: 360px;
      }

      /* アニメーション */

      @keyframes osirisCardIn {
        from {
          opacity: 0;
          transform: scale(.94);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      @keyframes osirisRise {
        from {
          opacity: 0;
          transform: translateY(22px);
          filter: brightness(2)
                  drop-shadow(0 0 25px #fff);
        }

        to {
          opacity: 1;
          transform: none;
          filter:
            drop-shadow(0 0 8px #ffdf77)
            drop-shadow(0 0 18px #ffbf47);
        }
      }

      @keyframes osirisHaloRotate {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }

      @keyframes osirisHaloPulse {
        0%, 100% {
          opacity: .65;
          transform: scale(.95);
        }

        50% {
          opacity: 1;
          transform: scale(1.08);
        }
      }

      @keyframes osirisSpark {
        from {
          transform: translateY(0);
          opacity: 0;
        }

        20% {
          opacity: 1;
        }

        to {
          transform: translateY(-520px);
          opacity: 0;
        }
      }

      @media (max-width: 400px) {
        #osiris-ending .ending-art-wrap {
          height: 240px;
        }

        #osiris-ending .ending-art {
          max-height: 220px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #osiris-ending *,
        #osiris-ending *::before,
        #osiris-ending *::after {
          animation: none !important;
        }
      }

    `;

    document.head.appendChild(style);

    /* エンディング画面を作成 */

    const overlay = document.createElement('section');

    overlay.id = 'osiris-ending';
    overlay.hidden = true;

    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute(
      'aria-labelledby',
      'osiris-ending-title'
    );

    overlay.innerHTML = `

      <div class="ending-card">

        <div class="ending-sparks"
             aria-hidden="true"></div>

        <div class="ending-ornament"
             aria-hidden="true">
          ✦ ◆ ✦
        </div>

        <p class="ending-first">
          14のかけらが、今ひとつになった……
        </p>

        <div class="ending-art-wrap">

          <img
            class="ending-art"
            src="osiris.png"
            alt="復活したオシリスの姿"
          >

        </div>

        <h2 id="osiris-ending-title">
          ✨ オシリス復活！ ✨
        </h2>

        <p>
          失われた14のかけらは、<br>
          ついにすべて集められた。
        </p>

        <p>
          あなたの勇気と知恵によって、<br>
          冥界の王オシリスは復活を遂げた。
        </p>

        <p>
          エジプトの大地に、
          再び希望の光が降り注ぐ。
        </p>

        <p class="ending-final">
          勇敢なる冒険者よ、ありがとう！
        </p>

        <div class="ending-complete">
          🏆 MISSION COMPLETE<br>
          オシリス復活の旅 達成！
        </div>

        <p>
          この画面を受付で見せよう！
        </p>

        <button
          type="button"
          id="osiris-ending-close">
          クリア画面に戻る ▶
        </button>

      </div>
    `;

    document.body.appendChild(overlay);

    /* 光の粒を作成 */

    const sparks =
      overlay.querySelector('.ending-sparks');

    for (let i = 0; i < 24; i++) {

      const span = document.createElement('span');

      span.className = 'spark';

      span.style.setProperty(
        '--left',
        `${(i * 41) % 100}%`
      );

      span.style.setProperty(
        '--duration',
        `${3 + (i % 5) * .65}s`
      );

      span.style.setProperty(
        '--delay',
        `${-(i % 8) * .55}s`
      );

      sparks.appendChild(span);
    }

    let lastFocus = null;
    let previousOverflow = '';

    const closeButton =
      overlay.querySelector('#osiris-ending-close');

    /* エンディング表示 */

    const show = () => {

      if (overlay.hidden) {

        lastFocus = document.activeElement;

        previousOverflow = document.body.style.overflow;

        overlay.hidden = false;

        document.body.style.overflow = 'hidden';

        /* エンディングを先頭から表示 */

        overlay.scrollTop = 0;

        const card =
          overlay.querySelector('.ending-card');

        if (card) {
          card.scrollTop = 0;
        }

        /* ボタンへの自動スクロールを防止 */

        closeButton.focus({
          preventScroll: true
        });

        requestAnimationFrame(() => {
          overlay.scrollTop = 0;
          if (card) card.scrollTop = 0;
        });

      }
    };

    /* エンディングを閉じる */

    const hide = () => {

      overlay.hidden = true;

      document.body.style.overflow = previousOverflow;

      if (
        lastFocus &&
        lastFocus.isConnected &&
        typeof lastFocus.focus === 'function'
      ) {
        lastFocus.focus({
          preventScroll: true
        });
      }
    };

    closeButton.addEventListener('click', hide);

    overlay.addEventListener('keydown', e => {

      if (e.key === 'Escape') {
        e.preventDefault();
        hide();
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        closeButton.focus({
          preventScroll: true
        });
      }

    });

    /* 演出再生ボタン */

    const replay = document.createElement('button');

    replay.type = 'button';

    replay.id = 'osiris-ending-replay';

    replay.textContent =
      '✨ 復活の演出をもう一度見る';

    victory.after(replay);

    replay.hidden = victory.hidden;

    replay.addEventListener('click', show);

    /* クリア状態を監視 */

    let previousWon = !victory.hidden;

    const observer = new MutationObserver(() => {

      const nowWon = !victory.hidden;

      replay.hidden = !nowWon;

      if (nowWon && !previousWon) {
        show();
      }

      if (!nowWon && !overlay.hidden) {
        hide();
      }

      previousWon = nowWon;

    });

    observer.observe(victory, {
      attributes: true,
      attributeFilter: ['hidden']
    });

    /* パーツQRから14個目を獲得した場合 */

    if (
      !victory.hidden &&
      new URLSearchParams(location.search).has('part')
    ) {
      show();
    }

  };

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      init,
      { once: true }
    );

  } else {

    init();

  }

})();
