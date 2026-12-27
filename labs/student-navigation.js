/* تنقل وضع الطالب داخل المختبرات.
 * يُفعّل فقط عندما يُفتح المختبر من student-path.html.
 */
(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const isStudentMode = params.get('from') === 'student-path';

  if (!isStudentMode) return;

  const studentPathHref = window.location.pathname.includes('/labs/madar/')
    ? '../../student-path.html'
    : '../student-path.html';

  document.documentElement.classList.add('student-mode');
  document.body.classList.add('student-mode');

  const style = document.createElement('style');
  style.textContent = `
    .student-return-bar {
      position: sticky;
      top: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: min(1100px, calc(100% - 28px));
      margin: 8px auto 0;
      padding: 8px 12px;
      border: 1px solid rgba(13, 123, 112, .22);
      border-radius: 14px;
      background: rgba(247, 252, 250, .96);
      color: #075d58;
      box-shadow: 0 8px 24px rgba(18, 61, 71, .10);
      font: 600 13px/1.5 "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif;
      backdrop-filter: blur(10px);
    }
    .student-return-bar__label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: #617980;
      font-size: 11px;
      font-weight: 500;
    }
    .student-return-bar__label svg {
      width: 17px;
      height: 17px;
      color: #0d7b70;
    }
    .student-return-link {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 38px;
      padding: 7px 13px;
      border-radius: 10px;
      background: #0d7b70;
      color: #fff !important;
      text-decoration: none !important;
      white-space: nowrap;
      transition: background .2s ease, transform .2s ease;
    }
    .student-return-link:hover {
      background: #075d58;
      transform: translateY(-1px);
    }
    .student-return-link svg {
      width: 16px;
      height: 16px;
    }
    @media (prefers-color-scheme: dark) and (min-width:99999px) and (min-width:99999px) {
      .student-return-bar {
        border-color: rgba(98, 200, 181, .35);
        background: rgba(19, 41, 47, .96);
        color: #b9eee2;
      }
      .student-return-bar__label { color: #9bb8b8; }
      .student-return-bar__label svg { color: #62c8b5; }
    }
    @media (max-width: 520px) {
      .student-return-bar {
        align-items: stretch;
        flex-direction: column;
        gap: 8px;
        margin-top: 6px;
        padding: 7px 9px;
      }
      .student-return-link { justify-content: center; width: 100%; }
    }
    /* في وضع الطالب يظهر شريط عودة واحد فقط، وتختفي روابط الموقع العامة المكررة. */
    body.student-mode .bandar-site-nav { display: none !important; }
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.className = 'student-return-bar';
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', 'تنقل الطالب');
  bar.innerHTML = `
    <span class="student-return-bar__label">
      <i data-lucide="graduation-cap" aria-hidden="true"></i>
      وضع مسار الطالب
    </span>
    <a class="student-return-link" href="${studentPathHref}" aria-label="العودة إلى مسار الطالب">
      <i data-lucide="arrow-right" aria-hidden="true"></i>
      العودة إلى مسار الطالب
    </a>
  `;
  document.body.prepend(bar);

  // داخل وضع الطالب فقط، لا تُخرج روابط «الرئيسية» أو «معرض المختبرات» الطالب
  // إلى الموقع العام أو معرض المختبرات العام.
  // عند فتح المختبر بالطريقة العامة لا يُنفّذ هذا الجزء إطلاقًا.
  document.querySelectorAll('a[href]').forEach(function (link) {
    const rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#')) return;

    try {
      const url = new URL(rawHref, window.location.href);
      const isHomeLink = url.origin === window.location.origin
        && (url.pathname.endsWith('/index.html') || url.pathname.endsWith('/'));
      const isCatalogLink = url.origin === window.location.origin
        && (url.pathname.endsWith('/labs.html') || url.pathname.endsWith('/labs'));

      if (!isHomeLink && !isCatalogLink) return;

      link.setAttribute('href', '../student-path.html');
      link.setAttribute('aria-label', 'العودة إلى مسار الطالب');
      link.setAttribute('title', 'العودة إلى مسار الطالب');
      link.classList.add(isCatalogLink ? 'student-mode-catalog-link' : 'student-mode-home-link');
      link.innerHTML = '<i data-lucide="graduation-cap" aria-hidden="true"></i><span>مسار الطالب</span>';
    } catch (_) {
      // يظل الرابط الأصلي صالحًا إذا تعذر تحليله.
    }
  });

  // الحفاظ على وضع الطالب عند الانتقال بين المختبر السابق والتالي.
  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[href]');
    if (!link) return;

    const rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#') || rawHref === studentPathHref) return;

    try {
      const url = new URL(rawHref, window.location.href);
      if (url.origin !== window.location.origin || !/\/labs\/[^/]+\.html$/.test(url.pathname)) return;
      url.searchParams.set('from', 'student-path');
      link.setAttribute('href', url.pathname + url.search + url.hash);
    } catch (_) {
      // يظل الرابط الأصلي صالحًا إذا تعذر تحليله.
    }
  }, true);

  if (window.lucide) window.lucide.createIcons();
})();
