/* جداول برامج القسم النسائي — ثروة ٢٠٢٦-٢٠٢٧م
   ملف مستقل: يضيف تبويب «جداول البرامج» في القائمة الجانبية + بطاقتين في اللوحة الرئيسية.
   يُحمَّل من admin.html عبر: <script src="assets/women-programs.js"></script>
   الأسعار فقط — لا تظهر أي تكاليف. حقل desc فاضي: اكتب فيه وصف البرنامج الحقيقي ويظهر بدل الوصف التلقائي. */
(function () {
  'use strict';
  if (window.__WP_LOADED) return; window.__WP_LOADED = true;

  var PROGRAMS = [
    { n: 'كيان', type: 'حضوري', period: 'العام الدراسي', mgr: 'أروى بن حميد', target: '١٥-٢٥ سنة', seats: 60, s: '2026-10-17', e: '2026-12-05', dur: '٨ أسابيع', meets: 8, days: 'السبت (أسبوعياً)', price: 500, desc: '' },
    { n: 'ورش تدريبية', type: 'حضوري', period: 'العام الدراسي', mgr: 'أروى بن حميد', target: '٩-١٤ / ١٥-٣٠ سنة', seats: 60, s: '2026-10-27', e: '2027-05-18', dur: 'سنة', meets: 30, days: 'الثلاثاء (أسبوعياً)', price: 100, desc: '' },
    { n: 'زهر', type: 'حضوري', period: 'العام الدراسي', mgr: 'أروى بن حميد', target: 'ابتدائي (٩-١٢)', seats: 60, s: '2026-10-15', e: '2026-12-03', dur: '٨ أسابيع', meets: 8, days: 'الخميس (أسبوعياً)', price: 500, desc: '' },
    { n: 'نساء ملهمات', type: 'حضوري', period: 'العام الدراسي', mgr: 'نعمة النجار', target: '١٨-٣٥ سنة', seats: 60, s: '2026-11-01', e: '2026-11-07', dur: '٧ أيام', meets: 7, days: '', price: 250, desc: '' },
    { n: 'رونق', type: 'حضوري', period: 'الصيف', mgr: 'أروى بن حميد', target: 'ابتدائي (٩-١٢)', seats: 60, s: '2027-07-04', e: '2027-07-21', dur: '١٢ يوم (٣ أسابيع)', meets: 12, days: 'الأحد - الأربعاء', price: 300, desc: '' },
    { n: 'رحاب', type: 'حضوري', period: 'الصيف', mgr: 'أروى بن حميد', target: '١٥-٢٥ سنة', seats: 60, s: '2027-08-27', e: '2027-09-15', dur: '١٢ يوم (٣ أسابيع)', meets: 12, days: 'الأحد - الأربعاء', price: 300, desc: '' },
    { n: 'حكايا', type: 'حضوري', period: 'رمضان', mgr: 'أروى بن حميد', target: 'ابتدائي', seats: 60, s: '2027-02-14', e: '2027-02-24', dur: '٩ أيام', meets: 9, days: 'الأحد - الخميس', price: 300, desc: '' },
    { n: 'عيدية', type: 'حضوري', period: 'العيد', mgr: 'أروى بن حميد', target: 'ابتدائي', seats: 60, s: '2027-03-25', e: '2027-03-25', dur: 'يوم', meets: 1, days: 'الخميس', price: 100, desc: '' },
    { n: 'زهوة', type: 'حضوري', period: 'العيد', mgr: 'أروى بن حميد', target: '١٥-٢٥ سنة', seats: 60, s: '2027-03-25', e: '2027-03-25', dur: 'يوم', meets: 1, days: 'الخميس', price: 100, desc: '' },
    { n: 'نُبل', type: 'حضوري', period: 'ذو الحجة', mgr: 'أروى بن حميد', target: '١٥-٢٥ سنة', seats: 60, s: '2027-04-29', e: '2027-05-01', dur: 'يومان', meets: 2, days: 'الخميس والسبت', price: null, desc: '' },
    { n: 'بدار', type: 'حضوري', period: 'ذو الحجة', mgr: 'أروى بن حميد', target: 'ابتدائي', seats: 60, s: '2027-04-25', e: '2027-04-27', dur: '٣ أيام', meets: 3, days: 'الأحد - الثلاثاء', price: null, desc: '' },
    { n: 'ثَوى', type: 'عن بُعد', period: 'الفصل الدراسي الأول', mgr: 'أمل عقيلي', target: 'ابتدائي', seats: 40, s: '2026-10-26', e: '2026-11-18', dur: '٨ أيام', meets: 8, days: 'الاثنين والأربعاء', price: 30, desc: '' },
    { n: 'مَكث', type: 'عن بُعد', period: 'الفصل الدراسي الأول', mgr: 'نوف الشمري', target: '١٣-٢٠ سنة', seats: 40, s: '2026-11-03', e: '2026-11-26', dur: '٨ أيام', meets: 8, days: 'الثلاثاء والخميس', price: 30, desc: '' },
    { n: 'نيورا', type: 'عن بُعد', period: 'الفصل الدراسي الأول', mgr: 'سهى المطيري', target: '١٨-٢٦ سنة', seats: 40, s: '2026-10-17', e: '2026-11-12', dur: '١٦ يوم (شهر)', meets: 16, days: 'السبت والأحد والثلاثاء والخميس', price: 100, desc: '' },
    { n: 'منارة الأخلاق', type: 'عن بُعد', period: 'الفصل الدراسي الثاني', mgr: 'سارة التميمي', target: '١٨ سنة فأعلى', seats: 40, s: '2027-04-10', e: '2027-05-01', dur: '٧ أيام', meets: 7, days: 'السبت والأحد', price: 0, desc: '' },
    { n: 'وعي قانوني', type: 'عن بُعد', period: 'الفصل الدراسي الثاني', mgr: 'أنوار النخالي', target: '١٦ سنة فأعلى', seats: 40, s: '2027-03-23', e: '2027-04-13', dur: '٤ أيام', meets: 4, days: 'الثلاثاء (أسبوعياً)', price: 0, desc: '' },
    { n: 'نواسة ٢ (رمضان)', type: 'عن بُعد', period: 'الفصل الدراسي الثاني', mgr: 'أمل عقيلي', target: 'ابتدائي', seats: 40, s: '2027-02-15', e: '2027-02-17', dur: '٣ أيام', meets: 3, days: 'الاثنين - الأربعاء', price: 0, desc: '' },
    { n: 'سمو ٢ (ذو الحجة)', type: 'عن بُعد', period: 'الفصل الدراسي الثاني', mgr: 'أمل عقيلي', target: 'ابتدائي', seats: 40, s: '2027-05-09', e: '2027-05-11', dur: '٣ أيام', meets: 3, days: 'الاثنين - الأربعاء', price: 0, desc: '' },
    { n: 'نضج', type: 'عن بُعد', period: 'الصيف', mgr: 'ريناد الجيزاني', target: '١٣ سنة فأعلى', seats: 40, s: '2027-07-31', e: '2027-08-19', dur: '٦ أيام', meets: 6, days: 'الخميس والسبت', price: 30, desc: '' }
  ];

  var RANGE_S = '2026-10-01', RANGE_E = '2027-09-30';
  var DAY = 864e5;

  function d(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  function days(a, b) { return Math.round((b - a) / DAY); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var fmtD = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' });
  var fmtShort = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { day: 'numeric', month: 'short' });
  var fmtMonth = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { month: 'long' });
  var fmtW = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-arab', { weekday: 'long' });
  var fmtHijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' });
  function num(n) { return Number(n).toLocaleString('ar-SA-u-nu-arab'); }
  function price(p) { if (p === null || p === undefined) return 'لم يُحدد بعد'; if (p === 0) return 'مجاني'; return num(p) + ' ريال'; }
  function dayWord(n) { if (n === 1) return 'يوم'; if (n === 2) return 'يومين'; if (n >= 3 && n <= 10) return num(n) + ' أيام'; return num(n) + ' يوم'; }
  function status(p, t) { var s = d(p.s), e = d(p.e); if (t < s) return { k: 'up', label: 'قادم', left: days(t, s) }; if (t > e) return { k: 'done', label: 'منتهي' }; return { k: 'live', label: 'جارٍ الآن', left: days(t, e) }; }
  function autoDesc(p) { var parts = ['برنامج ' + p.type + ' للفئة ' + p.target]; if (p.meets) parts.push(num(p.meets) + (p.meets === 1 ? ' لقاء' : ' لقاءات') + (p.days ? ' — ' + p.days : '')); parts.push('من ' + fmtShort.format(d(p.s)) + ' إلى ' + fmtShort.format(d(p.e))); return parts.join('، ') + '.'; }
  function descOf(p) { return p.desc && p.desc.trim() ? p.desc : autoDesc(p); }
  function nextWeek(t) { var add = (7 - t.getDay()) % 7 || 7; var s = new Date(t.getTime() + add * DAY); return { s: s, e: new Date(s.getTime() + 6 * DAY) }; }
  function overlaps(p, a, b) { return d(p.s) <= b && d(p.e) >= a; }

  var css = '#p-wprog .wp-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px}#p-wprog .wp-title{font-family:var(--f-head);font-size:20px;font-weight:600;color:var(--ink);margin:0}#p-wprog .wp-sub{color:var(--muted);font-size:13px;margin-top:2px}#p-wprog .wp-legend{display:flex;gap:14px;font-size:12.5px;color:var(--ink-2);align-items:center}#p-wprog .wp-legend i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-inline-end:6px;vertical-align:-1px}.wp-c-in{background:var(--navy)}.wp-c-on{background:var(--tq)}#p-wprog .wp-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}#p-wprog .wp-kpi{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;box-shadow:var(--shadow)}#p-wprog .wp-kpi b{display:block;font-family:var(--f-head);font-size:22px;color:var(--ink)}#p-wprog .wp-kpi span{font-size:12.5px;color:var(--muted)}#p-wprog .wp-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:14px;margin-bottom:14px}#p-wprog .wp-card h3{margin:0 0 10px;font-size:15px;color:var(--ink);font-family:var(--f-head);font-weight:600}#p-wprog .wp-filters{display:flex;gap:6px;flex-wrap:wrap}#p-wprog .wp-chip{border:1px solid var(--line-2);background:var(--card);color:var(--ink-2);border-radius:999px;padding:5px 12px;font:inherit;font-size:13px;cursor:pointer}#p-wprog .wp-chip.on{background:var(--navy);border-color:var(--navy);color:#fff}#p-wprog{min-width:0;max-width:100%}.wp-gantt{overflow-x:auto;width:0;min-width:100%}.wp-g-inner{min-width:860px;position:relative}.wp-g-months{display:grid;grid-template-columns:150px 1fr;position:sticky;top:0;background:var(--card);z-index:2}.wp-g-mrow{position:relative;height:30px;border-bottom:1px solid var(--line)}.wp-g-m{position:absolute;top:0;height:100%;border-inline-start:1px solid var(--line);font-size:12px;color:var(--muted);padding:7px 6px 0;white-space:nowrap;overflow:hidden}.wp-g-row{display:grid;grid-template-columns:150px 1fr;align-items:center;min-height:38px;border-bottom:1px dashed var(--line)}.wp-g-row:last-child{border-bottom:0}.wp-g-name{font-size:13.5px;color:var(--ink);padding-inline-end:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}.wp-g-name small{display:block;color:var(--faint);font-size:11px}.wp-g-track{position:relative;height:38px}.wp-g-grid{position:absolute;top:0;bottom:0;border-inline-start:1px solid var(--line);opacity:.6}.wp-bar{position:absolute;top:9px;height:20px;border-radius:6px;min-width:8px;cursor:pointer;color:#fff;font-size:11.5px;line-height:20px;padding:0 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:transform .12s, box-shadow .12s}.wp-bar:hover,.wp-bar:focus-visible{transform:translateY(-1px);box-shadow:0 4px 12px rgba(22,26,64,.22);outline:none}.wp-bar.done{opacity:.38}.wp-bar.live{box-shadow:0 0 0 2px var(--or)}.wp-today{position:absolute;top:0;bottom:0;width:2px;background:var(--or);z-index:1;pointer-events:none}.wp-today span{position:absolute;top:-1px;transform:translateX(50%);background:var(--or);color:#fff;font-size:10.5px;padding:1px 6px;border-radius:6px;white-space:nowrap}.wp-seq{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px;width:0;min-width:100%}.wp-step{flex:0 0 190px;border:1px solid var(--line);border-radius:var(--r-sm);padding:10px 12px;cursor:pointer;background:var(--card);position:relative;transition:border-color .12s, box-shadow .12s}.wp-step:hover{border-color:var(--tq);box-shadow:var(--shadow)}.wp-step .wp-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:6px}.wp-step b{font-size:14px;color:var(--ink)}.wp-step .wp-when{font-size:12px;color:var(--muted);margin-top:4px}.wp-step .wp-left{font-size:12px;margin-top:6px;font-weight:600;color:var(--tq-ink)}.wp-step.live .wp-left{color:var(--or-ink)}.wp-badge{display:inline-block;font-size:11px;border-radius:999px;padding:1px 8px;margin-inline-start:4px}.wp-badge.up{background:var(--tq-soft);color:var(--tq-ink)}.wp-badge.live{background:var(--or-soft);color:var(--or-ink)}.wp-badge.done{background:var(--hover);color:var(--muted)}#wp-tip{position:fixed;z-index:9999;max-width:280px;background:var(--ink);color:#fff;border-radius:10px;padding:9px 12px;font-size:12.5px;line-height:1.7;pointer-events:none;box-shadow:var(--shadow-2);opacity:0;transition:opacity .1s;font-family:var(--f-ui)}#wp-tip b{display:block;font-size:13.5px;margin-bottom:2px}#wp-tip .wp-tip-meta{color:#C9CCE6;font-size:11.5px;margin-top:3px}#wp-modal{position:fixed;inset:0;z-index:9998;background:rgba(22,26,64,.42);display:none;align-items:center;justify-content:center;padding:16px;font-family:var(--f-ui)}#wp-modal.on{display:flex}#wp-modal .wp-box{background:var(--card);border-radius:16px;max-width:520px;width:100%;max-height:90vh;overflow:auto;box-shadow:var(--shadow-2);direction:rtl}#wp-modal .wp-mh{padding:16px 18px;border-bottom:1px solid var(--line);display:flex;align-items:flex-start;gap:10px}#wp-modal .wp-mh h2{margin:0;font-family:var(--f-head);font-size:19px;color:var(--ink);flex:1}#wp-modal .wp-x{border:0;background:var(--hover);border-radius:8px;width:30px;height:30px;cursor:pointer;font-size:16px;color:var(--ink-2)}#wp-modal .wp-mb{padding:16px 18px}#wp-modal .wp-desc{background:var(--sel);border-radius:10px;padding:10px 12px;color:var(--ink-2);font-size:13.5px;line-height:1.8;margin-bottom:14px}#wp-modal dl{display:grid;grid-template-columns:130px 1fr;gap:8px 12px;margin:0;font-size:13.5px}#wp-modal dt{color:var(--muted)}#wp-modal dd{margin:0;color:var(--ink)}#wp-modal .wp-price{font-family:var(--f-head);font-size:18px;color:var(--tq-ink);font-weight:600}.wp-dlist{display:flex;flex-direction:column;gap:6px}.wp-ditem{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:var(--hover);cursor:pointer;font-size:13px}.wp-ditem:hover{background:var(--sel)}.wp-ditem b{color:var(--ink);font-weight:600}.wp-ditem .wp-dmeta{color:var(--muted);font-size:12px;margin-inline-start:auto;white-space:nowrap}.wp-dsec{font-size:11.5px;color:var(--faint);margin:8px 0 2px}';

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M7 14h4M7 17.5h7"/></svg>';
  var filter = { type: 'all', state: 'all' };
  function color(p) { return p.type === 'حضوري' ? 'var(--navy)' : 'var(--tq)'; }
  function sorted() { return PROGRAMS.slice().sort(function (a, b) { return d(a.s) - d(b.s) || d(a.e) - d(b.e); }); }

  function renderPane() {
    var pane = document.getElementById('p-wprog'); if (!pane) return;
    var t = today();
    var list = sorted().filter(function (p) { if (filter.type !== 'all' && p.type !== filter.type) return false; if (filter.state !== 'all' && status(p, t).k !== filter.state) return false; return true; });
    var all = sorted();
    var live = all.filter(function (p) { return status(p, t).k === 'live'; });
    var up = all.filter(function (p) { return status(p, t).k === 'up'; });
    var nxt = up[0];
    var rs = d(RANGE_S), re = d(RANGE_E), span = days(rs, re) + 1;
    function pos(x) { return Math.max(0, Math.min(100, days(rs, x) / span * 100)); }
    var months = '', grid = '';
    for (var m = new Date(rs); m <= re; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) {
      var mEnd = new Date(m.getFullYear(), m.getMonth() + 1, 1);
      var a = pos(m), w = pos(mEnd > re ? new Date(re.getTime() + DAY) : mEnd) - a;
      var label = fmtMonth.format(m) + (m.getMonth() === 0 || +m === +rs ? ' ' + num(m.getFullYear()).replace(/٬/g, '') : '');
      months += '<div class="wp-g-m" style="right:' + a + '%;width:' + w + '%">' + esc(label) + '</div>';
      grid += '<div class="wp-g-grid" style="right:' + a + '%"></div>';
    }
    var inRange = t >= rs && t <= re;
    function todayLine(first) { return inRange ? '<div class="wp-today" style="right:' + pos(t) + '%">' + (first ? '<span>اليوم</span>' : '') + '</div>' : ''; }
    var rows = list.map(function (p, i) {
      var st = status(p, t), s = d(p.s), e = d(p.e);
      var r = pos(s), w = Math.max(pos(new Date(e.getTime() + DAY)) - r, 0.7);
      return '<div class="wp-g-row"><div class="wp-g-name" data-wp="' + esc(p.n) + '">' + esc(p.n) + '<small>' + esc(p.type) + ' · ' + esc(p.period) + '</small></div><div class="wp-g-track">' + grid + todayLine(i === 0) + '<div class="wp-bar ' + st.k + '" tabindex="0" role="button" data-wp="' + esc(p.n) + '" style="right:' + r + '%;width:' + w + '%;background:' + color(p) + '">' + (w > 4 ? esc(p.n) : '') + '</div></div></div>';
    }).join('') || '<div class="muted small" style="padding:14px">ما فيه برامج بهذا الفلتر.</div>';
    var seq = up.concat().slice(0, 12);
    var seqHtml = live.concat(seq).map(function (p) {
      var st = status(p, t);
      var left = st.k === 'live' ? 'ينتهي بعد ' + dayWord(st.left) : (st.left === 0 ? 'يبدأ اليوم' : 'يبدأ بعد ' + dayWord(st.left));
      if (st.k === 'live' && st.left === 0) left = 'آخر يوم اليوم';
      return '<div class="wp-step ' + st.k + '" data-wp="' + esc(p.n) + '" tabindex="0" role="button"><div><span class="wp-dot" style="background:' + color(p) + '"></span><b>' + esc(p.n) + '</b><span class="wp-badge ' + st.k + '">' + st.label + '</span></div><div class="wp-when">' + fmtShort.format(d(p.s)) + (p.s !== p.e ? ' ← ' + fmtShort.format(d(p.e)) : '') + ' · ' + esc(p.type) + '</div><div class="wp-left">' + left + '</div></div>';
    }).join('') || '<div class="muted small">ما فيه برامج قادمة.</div>';
    function chip(group, val, label) { return '<button class="wp-chip' + (filter[group] === val ? ' on' : '') + '" data-f="' + group + ':' + val + '">' + label + '</button>'; }
    pane.innerHTML = '<div class="wp-head"><div><h2 class="wp-title">جداول البرامج — القسم النسائي</h2><div class="wp-sub">خطة ٢٠٢٦-٢٠٢٧م · مرّر الماوس على أي برنامج لوصفه، واضغط عليه لكل بياناته</div></div><div class="wp-legend"><span><i class="wp-c-in"></i>حضوري</span><span><i class="wp-c-on"></i>عن بُعد</span><span><i style="background:var(--or)"></i>اليوم</span></div></div><div class="wp-kpis"><div class="wp-kpi"><b>' + num(all.length) + '</b><span>برنامج في الخطة</span></div><div class="wp-kpi"><b>' + num(live.length) + '</b><span>جارية الآن</span></div><div class="wp-kpi"><b>' + num(up.length) + '</b><span>برامج قادمة</span></div><div class="wp-kpi"><b>' + (nxt ? esc(nxt.n) : '—') + '</b><span>' + (nxt ? 'البرنامج القادم · بعد ' + dayWord(status(nxt, t).left) : 'لا يوجد برنامج قادم') + '</span></div></div><div class="wp-card"><h3>تسلسل البرامج القادمة</h3><div class="wp-seq">' + seqHtml + '</div></div><div class="wp-card"><div class="wp-head" style="margin-bottom:10px"><h3 style="margin:0">الخط الزمني للسنة</h3><div class="wp-filters">' + chip('type', 'all', 'الكل') + chip('type', 'حضوري', 'حضوري') + chip('type', 'عن بُعد', 'عن بُعد') + '<span style="width:8px"></span>' + chip('state', 'all', 'كل الحالات') + chip('state', 'up', 'قادمة') + chip('state', 'live', 'جارية') + chip('state', 'done', 'منتهية') + '</div></div><div class="wp-gantt"><div class="wp-g-inner"><div class="wp-g-months"><div></div><div class="wp-g-mrow">' + months + '</div></div>' + rows + '</div></div></div>';
  }

  function find(n) { for (var i = 0; i < PROGRAMS.length; i++) if (PROGRAMS[i].n === n) return PROGRAMS[i]; }

  var tip;
  function showTip(p, ev) { if (!tip) { tip = document.createElement('div'); tip.id = 'wp-tip'; document.body.appendChild(tip); } var st = status(p, today()); tip.innerHTML = '<b>' + esc(p.n) + '</b>' + esc(descOf(p)) + '<div class="wp-tip-meta">' + st.label + ' · ' + esc(price(p.price)) + ' · اضغط للتفاصيل</div>'; tip.style.opacity = '1'; moveTip(ev); }
  function moveTip(ev) { if (!tip) return; var x = ev.clientX, y = ev.clientY, w = tip.offsetWidth, h = tip.offsetHeight; var left = x - w - 14; if (left < 8) left = x + 14; var top = y + 16; if (top + h > innerHeight - 8) top = y - h - 12; tip.style.left = left + 'px'; tip.style.top = top + 'px'; }
  function hideTip() { if (tip) tip.style.opacity = '0'; }

  var modal;
  function openModal(p) {
    hideTip();
    if (!modal) { modal = document.createElement('div'); modal.id = 'wp-modal'; modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.wp-x')) modal.classList.remove('on'); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal) modal.classList.remove('on'); }); document.body.appendChild(modal); }
    var t = today(), st = status(p, t), s = d(p.s), e = d(p.e);
    var left = st.k === 'up' ? (st.left === 0 ? 'يبدأ اليوم' : 'يبدأ بعد ' + dayWord(st.left)) : st.k === 'live' ? (st.left === 0 ? 'آخر يوم اليوم' : 'ينتهي بعد ' + dayWord(st.left)) : 'انتهى';
    function row(k, v) { return v === '' || v == null ? '' : '<dt>' + k + '</dt><dd>' + v + '</dd>'; }
    modal.innerHTML = '<div class="wp-box" role="dialog" aria-modal="true" aria-label="' + esc(p.n) + '"><div class="wp-mh"><span class="wp-dot" style="display:inline-block;width:12px;height:12px;border-radius:4px;margin-top:7px;background:' + color(p) + '"></span><h2>' + esc(p.n) + ' <span class="wp-badge ' + st.k + '" style="font-size:12px;vertical-align:3px">' + st.label + '</span></h2><button class="wp-x" aria-label="إغلاق">✕</button></div><div class="wp-mb"><div class="wp-desc">' + esc(descOf(p)) + '</div><dl>' + row('الرسوم', '<span class="wp-price">' + esc(price(p.price)) + '</span>') + row('الحالة', esc(left)) + row('نوع التنفيذ', esc(p.type)) + row('الفترة', esc(p.period)) + row('الفئة المستهدفة', esc(p.target)) + row('عدد المقاعد', num(p.seats) + ' مستفيدة') + row('تاريخ البدء', fmtW.format(s) + '، ' + fmtD.format(s) + '<br><small style="color:var(--muted)">' + fmtHijri.format(s) + '</small>') + row('تاريخ الانتهاء', fmtW.format(e) + '، ' + fmtD.format(e) + '<br><small style="color:var(--muted)">' + fmtHijri.format(e) + '</small>') + row('المدة', esc(p.dur)) + row('عدد اللقاءات', p.meets ? num(p.meets) : '') + row('أيام التنفيذ', esc(p.days || 'لم تُحدد بعد')) + row('مديرة البرنامج', esc(p.mgr)) + '</dl></div></div>';
    modal.classList.add('on'); var x = modal.querySelector('.wp-x'); if (x) x.focus();
  }

  function item(p, meta) { return '<div class="wp-ditem" data-wp="' + esc(p.n) + '" tabindex="0" role="button"><span class="wp-dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + color(p) + '"></span><b>' + esc(p.n) + '</b><span class="wp-dmeta">' + meta + '</span></div>'; }
  function dashCards() {
    var t = today(), lim = new Date(t.getTime() + 14 * DAY), all = sorted();
    var starting = all.filter(function (p) { var s = d(p.s); return s >= t && s <= lim; });
    var ending = all.filter(function (p) { var e = d(p.e), s = d(p.s); return s < t && e >= t && e <= lim; });
    var nw = nextWeek(t);
    var week = all.filter(function (p) { return overlaps(p, nw.s, nw.e); });
    var nxt = all.filter(function (p) { return d(p.s) > lim; })[0];
    var c1 = '';
    if (starting.length) c1 += '<div class="wp-dsec">تبدأ قريباً</div>' + starting.map(function (p) { var n = days(t, d(p.s)); return item(p, n === 0 ? 'يبدأ اليوم' : 'باقي ' + dayWord(n)); }).join('');
    if (ending.length) c1 += '<div class="wp-dsec">تنتهي قريباً</div>' + ending.map(function (p) { var n = days(t, d(p.e)); return item(p, n === 0 ? 'آخر يوم اليوم' : 'ينتهي بعد ' + dayWord(n)); }).join('');
    if (!starting.length) c1 += '<div class="muted small" style="margin-top:6px">ما فيه برامج تبدأ خلال أسبوعين.' + (nxt ? ' أقرب برنامج: <b>' + esc(nxt.n) + '</b> بعد ' + dayWord(days(t, d(nxt.s))) + '.' : '') + '</div>';
    var c2 = week.length ? week.map(function (p) { var s = d(p.s); var meta = s >= nw.s ? 'يبدأ ' + fmtW.format(s) : (p.days || 'جارٍ'); return item(p, esc(meta)); }).join('') : '<div class="muted small">ما فيه برامج الأسبوع القادم.</div>';
    function card(id, title, count, body) { return '<div class="dcard" data-wpcard="' + id + '"><h3>' + ICON + title + ' <span class="badge gray">' + num(count) + '</span><button class="more" data-wpgo="1">جداول البرامج ←</button></h3><div class="wp-dlist">' + body + '</div></div>'; }
    return card('soon', 'باقي أقل من أسبوعين', starting.length + ending.length, c1) + card('week', 'الأسبوع القادم <span class="muted small" style="font-weight:400">(' + fmtShort.format(nw.s) + ' – ' + fmtShort.format(nw.e) + ')</span>', week.length, c2);
  }
  var busy = false;
  function injectDash() { var g = document.querySelector('#p-home .dash-grid'); if (!g || busy) return; if (g.querySelector('[data-wpcard]')) return; busy = true; var wrap = document.createElement('div'); wrap.innerHTML = dashCards(); while (wrap.lastChild) g.insertBefore(wrap.lastChild, g.firstChild); busy = false; }

  function goPane() {
    active = true; ensure();
    document.querySelectorAll('nav [data-t]').forEach(function (b) { b.classList.toggle('on', b.dataset.t === 'wprog'); });
    document.querySelectorAll('section.pane').forEach(function (s) { s.classList.toggle('on', s.id === 'p-wprog'); });
    var h = document.getElementById('pgTitle'); if (h) h.textContent = 'جداول البرامج';
    renderPane();
    window.scrollTo(0, 0);
  }

  /* الصفحة تعيد بناء القائمة والمحتوى بعد التحميل، فنتأكد من وجود عناصرنا كل ما تغيّرت الصفحة */
  function ensure() {
    var nav = document.querySelector('nav'), home = document.getElementById('p-home');
    if (!nav || !home) return false;
    if (!document.getElementById('wp-css')) { var st = document.createElement('style'); st.id = 'wp-css'; st.textContent = css; document.head.appendChild(st); }
    if (!nav.querySelector('[data-t="wprog"]')) {
      var grp = document.createElement('div'); grp.className = 'sgrp'; grp.setAttribute('data-wpnav', '1'); grp.textContent = 'البرامج';
      var btn = document.createElement('button'); btn.dataset.t = 'wprog'; btn.innerHTML = ICON + 'جداول البرامج';
      var anchor = nav.querySelector('[data-t="settings"]');
      if (anchor) { nav.insertBefore(grp, anchor); nav.insertBefore(btn, anchor); } else { nav.appendChild(grp); nav.appendChild(btn); }
      if (active) btn.classList.add('on');
    }
    var sec = document.getElementById('p-wprog');
    if (!sec || sec.parentNode !== home.parentNode) {
      if (sec) sec.remove();
      sec = document.createElement('section'); sec.id = 'p-wprog'; sec.className = 'pane' + (active ? ' on' : '');
      home.parentNode.appendChild(sec);
      if (active) renderPane();
    }
    injectDash();
    return true;
  }
  var active = false, queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; ensure(); }); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('nav [data-t]'); if (!b) return;
    if (b.dataset.t === 'wprog') { e.stopImmediatePropagation(); e.preventDefault(); goPane(); }
    else { active = false; var me = document.getElementById('p-wprog'); if (me) me.classList.remove('on'); var mb = document.querySelector('nav [data-t="wprog"]'); if (mb) mb.classList.remove('on'); }
  }, true);

  document.addEventListener('mouseover', function (e) { var el = e.target.closest && e.target.closest('[data-wp]'); if (!el) return; var p = find(el.getAttribute('data-wp')); if (p) showTip(p, e); });
  document.addEventListener('mousemove', function (e) { if (tip && tip.style.opacity === '1') { if (e.target.closest && e.target.closest('[data-wp]')) moveTip(e); else hideTip(); } });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-wp]'); if (!el) return; var p = find(el.getAttribute('data-wp')); if (!p) return; var r = el.getBoundingClientRect(); showTip(p, { clientX: r.left + r.width / 2, clientY: r.bottom }); });
  document.addEventListener('focusout', hideTip);
  document.addEventListener('click', function (e) { var go = e.target.closest && e.target.closest('[data-wpgo]'); if (go) { e.preventDefault(); goPane(); return; } var f = e.target.closest && e.target.closest('#p-wprog [data-f]'); if (f) { var kv = f.dataset.f.split(':'); filter[kv[0]] = kv[1]; renderPane(); return; } var el = e.target.closest && e.target.closest('[data-wp]'); if (!el) return; var p = find(el.getAttribute('data-wp')); if (p) openModal(p); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; var el = e.target.closest && e.target.closest('[data-wp]'); if (!el || el.tagName === 'BUTTON') return; e.preventDefault(); var p = find(el.getAttribute('data-wp')); if (p) openModal(p); });

  function boot() { ensure(); new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true }); }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
  window.WomenPrograms = { data: PROGRAMS, open: goPane };
})();
