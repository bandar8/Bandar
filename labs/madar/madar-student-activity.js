/* جسر نشاط مدار الكيمياء إلى جلسة مسار الطالب وتقارير الإدارة. */
(function () {
  'use strict';
  const params = new URLSearchParams(window.location.search);
  if (params.get('from') !== 'student-path') return;

  const SUPABASE_FUNCTION_URL = 'https://xomnbmquixdakhbafncv.supabase.co/functions/v1/student-progress';
  const SESSION_KEY = 'chem-student-path-active-session';
  const sent = new Set();
  const labels = {
    home: 'الرئيسية · مدار الكيمياء',
    lab: 'مختبرات مدار الكيمياء',
    board: 'لوحة أوائل مدار الكيمياء',
    me: 'ملف الطالب · مدار الكيمياء',
    teacher: 'لوحة معلم مدار الكيمياء',
    daily: 'التحدي اليومي · مدار الكيمياء',
    sprint: 'سباق 60 ثانية · مدار الكيمياء',
    fix: 'مراجعة الأخطاء · مدار الكيمياء'
  };

  function session() {
    try {
      const value = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      return value && typeof value.sessionId === 'string' && value.sessionId ? value : null;
    } catch (_) {
      return null;
    }
  }

  function routeLabel() {
    const hash = window.location.hash.replace(/^#/, '') || 'home';
    const match = hash.match(/^([a-z]+)(?:-(.+))?$/);
    const type = match?.[1] || 'home';
    if (labels[type]) return labels[type];
    if (type === 'c') return 'مقرر ' + (match?.[2] || '').replace(/^k/, 'كيمياء ');
    if (type === 'l') return 'درس تفاعلي · مدار الكيمياء';
    if (type === 'q') return 'تحدي درس · مدار الكيمياء';
    if (type === 'cert') return 'شهادة إنجاز · مدار الكيمياء';
    if (type === 'lab') return 'مختبر افتراضي · مدار الكيمياء';
    return 'نشاط · مدار الكيمياء';
  }

  async function sendActivity() {
    const active = session();
    const key = 'madar:' + (window.location.hash.replace(/^#/, '') || 'home');
    if (!active || sent.has(key)) return;
    sent.add(key);
    try {
      await fetch(SUPABASE_FUNCTION_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          action: 'activity',
          session_id: active.sessionId,
          activity_type: 'madar',
          activity_key: key,
          activity_title: routeLabel(),
          progress_percent: 0,
          duration_seconds: Math.max(0, Math.floor((Date.now() - Number(active.startedAt || Date.now())) / 1000)),
          metadata: {source: 'madar-chemistry', hash: window.location.hash || '#home'}
        })
      });
    } catch (_) {
      // يبقى التقدم المحلي فعالًا إذا تعذر الاتصال بالخدمة.
    }
  }

  window.addEventListener('hashchange', () => setTimeout(sendActivity, 120));
  window.addEventListener('load', () => setTimeout(sendActivity, 180));
  setTimeout(sendActivity, 250);
})();
