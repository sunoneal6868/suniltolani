/* Pre-assessment for a client: one short screen at a time, at most three questions per screen.
   Answers are saved as the client goes. The questions come from the client's own pre-assessment,
   so they always match the template that was in place when the link was made. */
(function () {
  var root = document.getElementById('app');
  var code = root.getAttribute('data-code');
  var content = JSON.parse(document.getElementById('pa-content').textContent);
  var API = '/api/pre-assessments/public/' + encodeURIComponent(code);
  var TESTIMONI = /[?&]testimoni=1/.test(location.search);
  var view = null;
  var emergency = false;
  var pageKey = null;
  var testiKey = null;
  var testiDraft = loadDraft();

  /* Drafts stay in this browser only, so a reload does not lose the testimonial. Storage can be blocked, so every access is guarded. */
  function draftKey() { return 'pa-testimoni-' + code; }
  function loadDraft() {
    try { return JSON.parse(window.localStorage.getItem('pa-testimoni-' + code) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveDraft() {
    try { window.localStorage.setItem(draftKey(), JSON.stringify(testiDraft)); } catch (e) { /* storage blocked: the draft lives only on this screen */ }
  }
  function clearDraft() {
    try { window.localStorage.removeItem(draftKey()); } catch (e) { /* nothing to clear */ }
  }

  /* Each part of the journey has its own colour, so the client always knows where they are. */
  var GROUPS = {
    persetujuan: { accent: '#81252D', tint: '#F4E7E4' },
    profil: { accent: '#100F0E', tint: '#ECE6DA' },
    keamanan: { accent: '#2F5D62', tint: '#E3EEEC' },
    roda: { accent: '#8A6A3B', tint: '#F2EADB' },
    pertanyaan: { accent: '#81252D', tint: '#F4E7E4' },
    harapan: { accent: '#5B4A7A', tint: '#ECE7F3' },
    perjanjian: { accent: '#100F0E', tint: '#ECE6DA' },
    testimoni: { accent: '#8A6A3B', tint: '#F2EADB' }
  };
  var SECTION_LABEL = { persetujuan: 'Persetujuan', profil: 'Profil', keamanan: 'Keamanan', roda: 'Skor', pertanyaan: 'Pertanyaan', harapan: 'Harapan', perjanjian: 'Perjanjian' };
  var RISK_TEXT = 'Terima kasih sudah jujur tentang perasaan Anda. Keselamatan Anda yang paling penting. Jika Anda merasa berada dalam bahaya atau ingin menyakiti diri sendiri, mohon segera hubungi layanan darurat setempat, atau dekati orang yang Anda percaya. Sunil akan menghubungi Anda sesegera mungkin.';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function opt(list, current, blank) {
    var out = blank ? '<option value="">Pilih</option>' : '';
    return out + list.map(function (v) {
      return '<option value="' + esc(v) + '"' + (current === v ? ' selected' : '') + '>' + esc(v) + '</option>';
    }).join('');
  }
  function radios(name, list, current, labels) {
    return list.map(function (v) {
      return '<label class="pa-opt"><input type="radio" name="' + esc(name) + '" value="' + esc(v) + '"' + (current === v ? ' checked' : '') + '> ' + esc(labels ? labels[v] : v) + '</label>';
    }).join('');
  }
  function formValues(form) {
    var out = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) return;
      if (el.type === 'checkbox') out[el.name] = el.checked;
      else if (el.type === 'radio') { if (el.checked) out[el.name] = el.value; }
      else out[el.name] = el.value;
    });
    return out;
  }
  function pick(v, names) {
    var out = {};
    names.forEach(function (n) { if (v[n] !== undefined) out[n] = v[n]; });
    return out;
  }
  function chunk(list, size) {
    var out = [];
    for (var i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
    return out;
  }
  function tpl() { return view.template || {}; }
  function isHypno() { return view.kind === 'hypnotherapy'; }

  /* ---------- drawing the screen ---------- */

  function show(html, g) {
    var c = GROUPS[g] || GROUPS.persetujuan;
    root.innerHTML = '<header class="pa-top"><span class="pa-brand">SUNIL TOLANI</span><span class="pa-sub">Pre-assessment</span></header>' +
      '<div class="pa-screen pa-enter" style="--accent:' + c.accent + ';--tint:' + c.tint + '">' + html + '</div>';
    window.scrollTo(0, 0);
  }

  function inactive(message) {
    show('<section class="pa-card"><h1>Sunil Tolani</h1><p class="pa-note">' + esc(message) + '</p></section>', 'persetujuan');
  }

  function emergencyBox() {
    return emergency ? '<div class="pa-alert" role="alert">' + esc(RISK_TEXT) + '</div>' : '';
  }

  function sectionOrder() {
    var out = ['persetujuan', 'profil'];
    if ((tpl().screening || []).length) out.push('keamanan');
    if ((tpl().wheel || []).length) out.push('roda');
    out.push('pertanyaan', 'harapan', 'perjanjian');
    return out;
  }

  function barHead(chipText, cheer, pct) {
    return '<div class="pa-progress">' +
      '<div class="pa-meta"><span class="pa-chip">' + esc(chipText) + '</span><span class="pa-pct">' + pct + '%</span></div>' +
      '<div class="pa-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      '<p class="pa-cheer">' + esc(cheer) + '</p></div>';
  }

  function progressHead(page, cheer, pct) {
    var order = sectionOrder();
    var n = order.indexOf(page.g) + 1;
    return barHead('Bagian ' + n + ' dari ' + order.length + ' · ' + SECTION_LABEL[page.g], cheer, pct);
  }

  function cheerFor(i, list) {
    var remaining = list.length - i - 1;
    if (remaining <= 0) return 'Langkah terakhir. Sedikit lagi selesai.';
    if (remaining <= 3) return 'Sedikit lagi, tinggal ' + remaining + ' langkah.';
    if (i === 0) return 'Pelan-pelan saja, kita mulai dari sini.';
    return 'Bagus, ' + i + ' langkah sudah selesai.';
  }

  /* ---------- the screens, in order ---------- */

  function answered(key) { return !!view.answers && view.answers[key] !== undefined; }
  function screened(key) { return !!view.screening && (view.screening[key] === 'ya' || view.screening[key] === 'tidak'); }

  /** The screens for this client, built from the template saved on their pre-assessment. */
  function pages() {
    var t = tpl();
    var pr = view.profile || {};
    var ex = view.expectations || {};
    var questions = (t.questions || []).map(function (q) {
      return { t: q.options && q.options.length ? 'select' : 'textarea', name: q.key, label: q.text, options: q.options, src: 'answers' };
    });
    if (t.shared) questions.push({ t: 'textarea', name: t.shared.key, label: t.shared.text, src: 'answers' });

    var list = [
      { key: 'consent', g: 'persetujuan', kind: 'consent', title: 'Persetujuan', done: !!view.consent.privacyAcceptedAt },
      { key: 'package', g: 'profil', kind: 'package', title: 'Paket Anda', done: !!view.consent.privacyAcceptedAt },
      {
        key: 'profile1', g: 'profil', kind: 'fields', step: 'profile', title: 'Tentang Anda',
        intro: 'Supaya Sunil bisa menyapa Anda dengan tepat.',
        items: [
          { t: 'input', name: 'fullName', label: 'Nama lengkap', src: 'profile', fallback: view.client.name, required: true },
          { t: 'input', name: 'nickname', label: 'Nama panggilan', src: 'profile' },
          { t: 'input', name: 'whatsapp', label: 'Nomor WhatsApp', src: 'profile', fallback: view.client.whatsapp, required: true }
        ],
        done: !!(pr.fullName && pr.whatsapp)
      },
      {
        key: 'profile2', g: 'profil', kind: 'fields', step: 'profile', title: 'Cara Anda dibantu',
        intro: 'Jawaban ini membantu Sunil menyiapkan sesi pertama yang sesuai dengan Anda.',
        items: [
          { t: 'select', name: 'timezone', label: 'Zona waktu', options: content.timezones, src: 'profile', blank: false },
          { t: 'radio', name: 'supportStyle', label: 'Ketika ingin dibantu, Anda biasanya lebih nyaman dengan cara seperti apa?', options: content.supportStyles, labels: content.supportLabel, src: 'profile' }
        ],
        done: !!(pr.timezone && pr.supportStyle)
      }
    ];

    chunk(t.screening || [], 3).forEach(function (grp, i) {
      list.push({
        key: 'aman' + i, g: 'keamanan', kind: 'screening', step: 'screening', title: 'Supaya sesi aman untuk Anda',
        intro: i === 0 ? 'Jawaban Ya tidak membuat Anda ditolak. Sunil hanya akan bicara dulu dengan Anda sebelum sesi, supaya sesi aman dan nyaman.' : '',
        items: grp.map(function (q) { return { t: 'yesno', name: q.key, label: q.text }; }),
        done: grp.every(function (q) { return screened(q.key); })
      });
    });

    chunk(t.wheel || [], 3).forEach(function (grp, i) {
      list.push({
        key: 'roda' + i, g: 'roda', kind: 'wheel', step: 'questionnaire', title: t.wheelTitle || 'Skor Anda',
        intro: 'Tap skor 1 sampai 10. Gambar akan terisi mengikuti pilihan Anda.',
        items: grp.map(function (a) { return { t: 'chips', name: a.key, label: a.label, src: 'answers' }; }),
        done: grp.every(function (a) { return answered(a.key); })
      });
    });

    if (t.priority) {
      list.push({
        key: 'prioritas', g: 'roda', kind: 'fields', step: 'questionnaire', title: 'Prioritas Anda',
        items: [{ t: 'textarea', name: t.priority.key, label: t.priority.text, src: 'answers' }],
        done: answered(t.priority.key)
      });
    }

    chunk(questions, 3).forEach(function (grp, i) {
      list.push({
        key: 'tanya' + i, g: 'pertanyaan', kind: 'fields', step: 'questionnaire', title: 'Pertanyaan',
        intro: i === 0 ? 'Tidak ada jawaban yang benar atau salah. Jawablah dengan jujur, itu yang paling membantu.' : '',
        items: grp,
        done: grp.every(function (q) { return answered(q.name); })
      });
    });

    list.push({
      key: 'harapan', g: 'harapan', kind: 'fields', step: 'expectations', title: 'Harapan kita bersama',
      intro: 'Tuliskan dengan bahasa Anda sendiri.',
      items: ['wantFeel', 'fromCoach', 'avoid'].map(function (k) { return { t: 'textarea', name: k, label: content.expectationLabel[k], src: 'expectations' }; }),
      done: typeof ex.wantFeel === 'string'
    });

    list.push({ key: 'perjanjian', g: 'perjanjian', kind: 'agreement', step: 'agreement', title: 'Perjanjian', done: !!view.agreement.acceptedAt });
    return list;
  }

  function findIndex(list, key) {
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return i;
    return -1;
  }
  function nextKeyAfter(key) {
    var list = pages(), i = findIndex(list, key);
    return i >= 0 && i + 1 < list.length ? list[i + 1].key : 'done';
  }
  function prevKeyBefore(key) {
    var list = pages(), i = findIndex(list, key);
    return i > 0 ? list[i - 1].key : 'welcome';
  }
  function resumeKey() {
    if (!view.consent.privacyAcceptedAt) return 'welcome';
    var list = pages();
    for (var i = 0; i < list.length; i++) if (!list[i].done) return list[i].key;
    return 'done';
  }

  function current(item) {
    if (item.src === 'profile') {
      var v = (view.profile || {})[item.name];
      return v !== undefined && v !== null && v !== '' ? v : item.fallback;
    }
    if (item.src === 'expectations') return (view.expectations || {})[item.name];
    if (item.t === 'yesno') return (view.screening || {})[item.name];
    return (view.answers || {})[item.name];
  }

  function renderItem(item, forced) {
    var v = forced !== undefined ? forced : current(item);
    if (item.t === 'input') {
      return '<label class="pa-field">' + esc(item.label) + '<input name="' + esc(item.name) + '" value="' + esc(v || '') + '"' + (item.required ? ' required' : '') + '></label>';
    }
    if (item.t === 'textarea') {
      return '<label class="pa-field">' + esc(item.label) + '<textarea name="' + esc(item.name) + '" rows="3"' + (item.max ? ' maxlength="' + item.max + '"' : '') + (item.required ? ' required' : '') + '>' + esc(v || '') + '</textarea></label>';
    }
    if (item.t === 'select') {
      return '<label class="pa-field">' + esc(item.label) + '<select name="' + esc(item.name) + '">' + opt(item.options, v, item.blank !== false) + '</select></label>';
    }
    if (item.t === 'radio') {
      return '<fieldset class="pa-group"><legend>' + esc(item.label) + '</legend>' + radios(item.name, item.options, v, item.labels) + '</fieldset>';
    }
    if (item.t === 'yesno') {
      return '<fieldset class="pa-group pa-yesno"><legend>' + esc(item.label) + '</legend>' +
        '<label class="pa-opt"><input type="radio" name="' + esc(item.name) + '" value="tidak"' + (v === 'tidak' ? ' checked' : '') + ' required> Tidak</label>' +
        '<label class="pa-opt"><input type="radio" name="' + esc(item.name) + '" value="ya"' + (v === 'ya' ? ' checked' : '') + ' required> Ya</label></fieldset>';
    }
    if (item.t === 'chips') {
      var chips = '';
      for (var i = 1; i <= 10; i++) {
        chips += '<label class="pa-score"><input type="radio" name="' + esc(item.name) + '" value="' + i + '" data-wheel' + (String(v) === String(i) ? ' checked' : '') + '><span>' + i + '</span></label>';
      }
      return '<fieldset class="pa-scale"><legend>' + esc(item.label) + '</legend><div class="pa-scale-row">' + chips + '</div>' +
        '<div class="pa-scale-ends"><span>Sangat kurang</span><span>Sangat baik</span></div></fieldset>';
    }
    if (item.t === 'cards') {
      return '<fieldset class="pa-group"><legend>' + esc(item.label) + '</legend>' + item.options.map(function (o) {
        return '<label class="pa-opt-block"><input type="radio" name="' + esc(item.name) + '" value="' + esc(o.v) + '"' + (v === o.v ? ' checked' : '') + ' required> <strong>' + esc(o.l) + '</strong><span>' + esc(o.d) + '</span></label>';
      }).join('') + '</fieldset>';
    }
    if (item.t === 'check') {
      return '<label class="pa-check"><input type="checkbox" name="' + esc(item.name) + '"' + (v ? ' checked' : '') + '> ' + esc(item.label) + '</label>';
    }
    return '';
  }

  function screenPage(found) {
    var page = found.page, list = found.list, i = found.index;
    var pct = Math.round(((i + 1) / list.length) * 100);
    return progressHead(page, cheerFor(i, list), pct) + '<section class="pa-card">' + pageBody(page) + '</section>';
  }

  function submitButton(label, backAttr, disabled) {
    return '<p class="pa-status" id="pa-status" role="status"></p>' +
      '<div class="pa-actions">' + (backAttr ? '<button type="button" class="pa-back-btn" ' + backAttr + '>Sebelumnya</button>' : '') +
      '<button type="submit" class="pa-btn"' + (disabled ? ' disabled' : '') + '>' + esc(label) + '</button></div>';
  }

  function nextLabel(page) {
    var list = pages(), i = findIndex(list, page.key), nxt = list[i + 1];
    if (!nxt) return 'Setujui dan selesai';
    if (nxt.g === page.g) return 'Lanjut';
    return 'Lanjut ke ' + SECTION_LABEL[nxt.g];
  }

  function backFor(page) { return 'data-back="' + esc(prevKeyBefore(page.key)) + '"'; }

  function pageBody(page) {
    if (page.kind === 'consent') {
      var what = isHypno()
        ? 'Layanan ini adalah sesi hipnoterapi non-klinis untuk pengembangan diri. Layanan ini bukan psikoterapi, perawatan medis, atau pengganti perawatan oleh dokter, psikiater, maupun psikolog. Sunil tidak memberikan diagnosis atau pengobatan.'
        : 'Layanan ini adalah coaching, bukan psikoterapi, konseling klinis, konsultasi medis, konsultasi hukum, atau nasihat keuangan. Coaching membantu Anda berpikir, merencanakan, dan bertindak. Coaching tidak melakukan diagnosis dan tidak menggantikan bantuan profesional.';
      var tick = isHypno()
        ? 'Saya memahami bahwa layanan ini adalah hipnoterapi non-klinis, bukan terapi medis atau psikologis.'
        : 'Saya memahami bahwa layanan ini adalah coaching, bukan terapi atau konsultasi profesional lainnya.';
      return '<p class="pa-kicker">Sebelum kita mulai</p><h1>Beberapa hal penting</h1><ul class="pa-list">' +
        '<li>' + esc(what) + '</li>' +
        '<li>Jawaban Anda hanya dibaca oleh Sunil. Data tidak dibagikan kepada pihak lain tanpa persetujuan Anda, kecuali diwajibkan oleh hukum.</li>' +
        '<li>Anda boleh melewati pertanyaan mana pun yang tidak nyaman.</li>' +
        '<li>Apabila selama proses Anda membutuhkan dukungan lain, Sunil akan membantu mengarahkan Anda kepada profesional yang tepat.</li></ul>' +
        '<form id="pa-form">' +
        '<label class="pa-check"><input type="checkbox" name="disclaimerAccepted"> ' + esc(tick) + '</label>' +
        '<label class="pa-check"><input type="checkbox" name="privacyAccepted"> Saya menyetujui data pribadi dan jawaban saya dipakai hanya untuk keperluan sesi ini.</label>' +
        submitButton('Lanjut', 'data-back="welcome"', true) + '</form>';
    }
    if (page.kind === 'package') {
      var p = view.pkg || {};
      return '<h1>Paket Anda</h1><dl class="pa-dl">' +
        '<dt>Layanan</dt><dd>' + esc(view.kindLabel) + (p.category === 'free' ? ' (sesi gratis)' : '') + '</dd>' +
        '<dt>Jumlah sesi</dt><dd>' + esc(p.sessionCount) + ' sesi</dd>' +
        '<dt>Durasi per sesi</dt><dd>' + esc(p.sessionDurationMin) + ' menit</dd>' +
        (Number(p.bonusDurationMin) > 0 ? '<dt>Bonus</dt><dd>Hingga ' + esc(p.bonusDurationMin) + ' menit tambahan di setiap sesi</dd>' : '') +
        '<dt>Format</dt><dd>Online atau offline, sesuai kesepakatan</dd>' +
        '<dt>Bahasa</dt><dd>Indonesia, Inggris, atau campuran</dd>' +
        '<dt>Masa program</dt><dd>' + esc(p.programDurationDays) + ' hari sejak aktif</dd></dl>' +
        '<p class="pa-note">Kalau ada yang tidak sesuai dengan paket yang Anda beli, hubungi Sunil sebelum melanjutkan.</p>' +
        '<div class="pa-actions"><button type="button" class="pa-back-btn" ' + backFor(page) + '>Sebelumnya</button>' +
        '<button type="button" class="pa-btn" data-next>Sesuai, lanjut</button></div>';
    }
    if (page.kind === 'wheel') {
      return '<h1>' + esc(page.title) + '</h1><p class="pa-note">' + esc(page.intro) + '</p>' +
        '<div class="pa-wheel" id="pa-wheel">' + wheelSvg(tpl().wheel, view.answers || {}) + '</div>' +
        '<form id="pa-form">' + page.items.map(function (it) { return renderItem(it); }).join('') + submitButton(nextLabel(page), backFor(page)) + '</form>';
    }
    if (page.kind === 'agreement') {
      return '<h1>Perjanjian layanan</h1>' +
        '<p>Silakan baca perjanjian di bawah ini. Anda perlu menyetujuinya sebelum selesai.</p>' +
        '<div class="pa-agreement">' + view.clauses.map(function (c) {
          return '<h3>' + esc(c.title) + '</h3>' + c.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('');
        }).join('') + '</div>' +
        '<form id="pa-form">' +
        '<label class="pa-check"><input type="checkbox" name="readAndUnderstood"> Saya telah membaca dan memahami perjanjian ini.</label>' +
        '<label class="pa-check"><input type="checkbox" name="acceptTerms"> Saya menyetujui syarat dan ketentuan di atas.</label>' +
        renderItem({ t: 'input', name: 'signatureName', label: 'Tanda tangan digital: ketik nama lengkap Anda', required: true, src: 'agreement' }) +
        submitButton('Setujui dan selesai', backFor(page)) + '</form>';
    }
    var extra = page.key === 'harapan' ? emergencyBox() : '';
    var note = page.key === 'harapan' ? '<details class="pa-details"><summary>Lihat komitmen kita bersama</summary>' +
      '<table class="pa-table"><thead><tr><th>Yang akan Sunil lakukan</th><th>Yang Anda komitmenkan</th></tr></thead><tbody>' +
      '<tr><td>Mendengarkan dengan penuh perhatian</td><td>Hadir tepat waktu pada setiap sesi</td></tr>' +
      '<tr><td>Menantang asumsi dengan hormat</td><td>Mengerjakan latihan kecil di antara sesi</td></tr>' +
      '<tr><td>Menjaga kerahasiaan percakapan</td><td>Jujur, meskipun terasa tidak nyaman</td></tr>' +
      '<tr><td>Memberi arah yang konkret</td><td>Memberi tahu jika ada perubahan jadwal</td></tr></tbody></table></details>' : '';
    return extra + '<h1>' + esc(page.title) + '</h1>' + (page.intro ? '<p class="pa-note">' + esc(page.intro) + '</p>' : '') +
      '<form id="pa-form">' + page.items.map(function (it) { return renderItem(it); }).join('') + note + submitButton(nextLabel(page), backFor(page)) + '</form>';
  }

  function screenWelcome() {
    return '<section class="pa-card"><p class="pa-kicker">' + esc(view.kindLabel) + '</p><h1>Selamat datang, ' + esc(view.client.name || '') + '</h1>' +
      '<p>Terima kasih sudah memilih untuk memulai ini bersama Sunil. Sebelum sesi pertama, ada beberapa langkah singkat supaya kita saling memahami. Setiap layar hanya berisi sedikit pertanyaan, dan Anda bisa berhenti kapan saja. Jawaban Anda tersimpan otomatis.</p>' +
      '<button type="button" class="pa-btn" data-go="consent">Mulai</button></section>';
  }

  function screenDone() {
    var jumps = [['consent', 'persetujuan'], ['profile1', 'profil']];
    if ((tpl().screening || []).length) jumps.push(['aman0', 'jawaban keamanan']);
    jumps.push([(tpl().wheel || []).length ? 'roda0' : 'tanya0', 'jawaban'], ['harapan', 'harapan']);
    return '<section class="pa-card">' + emergencyBox() +
      '<div class="pa-done-mark" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg></div>' +
      '<p class="pa-kicker">Selesai</p><h1>Anda sudah siap</h1>' +
      '<p>Terima kasih, ' + esc(view.client.name || '') + '. Pre-assessment Anda sudah lengkap. Sunil akan membaca jawaban Anda sebelum sesi pertama.</p>' +
      '<dl class="pa-dl"><dt>Layanan</dt><dd>' + esc(view.kindLabel) + '</dd></dl>' +
      '<p class="pa-note">Kalau ingin mengubah jawaban, Anda bisa kembali ke bagian mana pun sebelum sesi pertama.</p>' +
      '<div class="pa-jump">' + jumps.map(function (j) {
        return '<button type="button" class="pa-link" data-jump="' + j[0] + '">Ubah ' + esc(j[1]) + '</button>';
      }).join('') + '</div>' +
      '<a class="pa-btn pa-download" href="' + API + '/pdf" download>Unduh ringkasan (PDF)</a>' +
      '<blockquote class="pa-quote">Setiap perjalanan besar dimulai dari satu langkah kecil. Langkah Anda sudah dimulai.</blockquote>' +
      '</section>';
  }

  function screenTestimonialLater() {
    return '<section class="pa-card"><p class="pa-kicker">Testimoni</p><h1>Terima kasih atas kesediaan Anda</h1>' +
      '<p>Halaman testimoni terbuka setelah program Anda selesai. Sunil akan mengirimkan tautannya pada waktunya.</p></section>';
  }
  function screenThanks() {
    return '<section class="pa-card"><p class="pa-kicker">Terima kasih</p><h1>Testimoni Anda sudah diterima</h1><p>Terima kasih atas waktu dan kepercayaan Anda.</p></section>';
  }

  /* ---------- saving ---------- */

  function save(step, data, after) {
    var status = document.getElementById('pa-status');
    var btn = document.querySelector('#pa-form button[type=submit]');
    var wasDisabled = btn ? btn.disabled : false;
    if (btn) btn.disabled = true;
    fetch(API + '/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ step: step, data: data })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (b) { return { ok: r.ok, body: b }; });
    }).then(function (res) {
      if (!res.ok) {
        if (status) status.textContent = res.body.message || 'Maaf, jawaban belum tersimpan. Coba lagi.';
        if (btn) btn.disabled = wasDisabled;
        return;
      }
      view = res.body.view;
      if (res.body.risk) emergency = true;
      after();
    }).catch(function () {
      if (status) status.textContent = 'Koneksi terputus. Jawaban belum tersimpan, silakan coba lagi.';
      if (btn) btn.disabled = wasDisabled;
    });
  }

  function requestFor(page, v) {
    if (page.kind === 'consent') return { step: 'consent', data: pick(v, ['privacyAccepted', 'disclaimerAccepted']) };
    if (page.kind === 'agreement') return { step: 'agreement', data: pick(v, ['readAndUnderstood', 'acceptTerms', 'signatureName']) };
    var names = page.items.map(function (it) { return it.name; });
    if (page.step === 'profile') return { step: 'profile', data: pick(v, names) };
    if (page.step === 'expectations') return { step: 'expectations', data: pick(v, names) };
    if (page.step === 'screening') return { step: 'screening', data: { screening: pick(v, names) } };
    return { step: 'questionnaire', data: { answers: pick(v, names) } };
  }

  /* ---------- score picture ---------- */

  function wrapLabel(text, max) {
    var words = String(text || '').split(' '), lines = [], line = '';
    words.forEach(function (w) {
      if ((line + ' ' + w).trim().length > max && line) { lines.push(line); line = w; }
      else line = (line + ' ' + w).trim();
    });
    if (line) lines.push(line);
    return lines;
  }

  /** One spoke per area, a ring for each score from 1 to 10. */
  function wheelSvg(areas, scores) {
    areas = areas || [];
    var n = areas.length, cx = 260, cy = 240, R = 112, rings = 10;
    if (n < 3) return '';
    var angle = function (i) { return -Math.PI / 2 + (2 * Math.PI * i) / n; };
    var pt = function (i, r) { return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))]; };
    var out = '<svg viewBox="0 0 520 480" role="img" aria-label="Gambar skor" class="pa-wheel-svg">';
    for (var k = 1; k <= rings; k++) {
      var rr = (R * k) / rings, ring = [];
      for (var i = 0; i < n; i++) ring.push(pt(i, rr).join(','));
      out += '<polygon points="' + ring.join(' ') + '" fill="none" stroke="' + (k === rings ? '#BDA784' : '#E6DECF') + '" stroke-width="' + (k === rings ? 1.4 : 0.8) + '"/>';
    }
    for (var j = 0; j < n; j++) {
      var end = pt(j, R);
      out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + end[0].toFixed(1) + '" y2="' + end[1].toFixed(1) + '" stroke="#E6DECF"/>';
      var lab = pt(j, R + 20), sin = Math.sin(angle(j)), cos = Math.cos(angle(j));
      var anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
      var lines = wrapLabel(areas[j].label, 13), lh = 19;
      var y0 = sin < -0.3 ? lab[1] - (lines.length - 1) * lh : sin > 0.3 ? lab[1] + 14 : lab[1] - ((lines.length - 1) * lh) / 2 + 6;
      out += '<text text-anchor="' + anchor + '" font-size="16" fill="#100F0E" font-family="Arial, sans-serif">';
      lines.forEach(function (ln, li) { out += '<tspan x="' + lab[0].toFixed(1) + '" y="' + (y0 + li * lh).toFixed(1) + '">' + esc(ln) + '</tspan>'; });
      out += '</text>';
    }
    var poly = [], dots = '';
    for (var m = 0; m < n; m++) {
      var v = Math.max(0, Math.min(10, Number(scores[areas[m].key]) || 0));
      var p = pt(m, (R * v) / rings);
      poly.push(p.join(','));
      if (v > 0) dots += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="#81252D"/>';
    }
    out += '<polygon class="pa-wheel-shape" points="' + poly.join(' ') + '" fill="rgba(189,167,132,.35)" stroke="#81252D" stroke-width="2.5" stroke-linejoin="round"/>';
    return out + dots + '</svg>';
  }

  function refreshWheel() {
    var wheel = document.getElementById('pa-wheel');
    if (!wheel) return;
    var scores = {};
    Object.keys(view.answers || {}).forEach(function (k) { scores[k] = view.answers[k]; });
    Array.prototype.forEach.call(root.querySelectorAll('input[data-wheel]:checked'), function (el) { scores[el.name] = el.value; });
    wheel.innerHTML = wheelSvg(tpl().wheel, scores);
  }

  /* ---------- testimonial (after the program) ---------- */

  function testiPages() {
    var q = content.testimonialQuestions;
    var reach = view.contactEmail ? 'menghubungi Sunil melalui ' + view.contactEmail : 'menghubungi Sunil';
    return [
      { key: 'cerita', kind: 'testi', title: 'Cerita Anda', intro: 'Tuliskan pengalaman Anda dengan bahasa sendiri. Tidak ada jawaban yang salah.',
        items: [{ t: 'textarea', name: 'text', label: 'Testimoni Anda (maksimal 500 karakter)', max: 500, required: true }] },
      { key: 'nama', kind: 'testi', title: 'Tampilan nama', intro: 'Pilih bagaimana nama Anda ditampilkan.',
        items: [
          { t: 'cards', name: 'displayChoice', label: 'Nama yang ditampilkan', options: [
            { v: 'full', l: 'Nama lengkap', d: '' },
            { v: 'initial', l: 'Inisial saja', d: 'Contoh: R. S.' },
            { v: 'nickname', l: 'Nama panggilan dan profesi', d: 'Contoh: Rina, Pemilik Usaha Kuliner' },
            { v: 'anonymous', l: 'Anonim', d: '' }
          ] },
          { t: 'input', name: 'profession', label: 'Profesi (kalau memilih nama panggilan dan profesi)' }
        ] },
      { key: 'refleksi1', kind: 'testi', title: 'Refleksi', intro: 'Opsional. Boleh dilewati.',
        items: [{ t: 'textarea', name: 't1', label: q[0].text }, { t: 'textarea', name: 't2', label: q[1].text }] },
      { key: 'refleksi2', kind: 'testi', title: 'Refleksi lanjutan', intro: 'Opsional. Boleh dilewati.',
        items: [{ t: 'textarea', name: 't3', label: q[2].text }, { t: 'textarea', name: 't4', label: q[3].text }] },
      { key: 'setuju', kind: 'testi-consent', title: 'Persetujuan', intro: 'Ketiga persetujuan ini perlu dicentang sebelum testimoni dikirim.',
        items: [
          { t: 'check', name: 'consentPublish', label: 'Saya setuju testimoni dan nama yang saya pilih dipakai oleh Sunil Tolani untuk promosi, termasuk di website, media sosial, materi pemasaran, dan presentasi.' },
          { t: 'check', name: 'consentWithdraw', label: 'Saya paham bahwa saya bisa menarik persetujuan ini kapan saja dengan ' + reach + '. Setelah itu, testimoni tidak dipakai di materi baru, dan materi yang sudah terbit diupayakan diturunkan dalam waktu yang wajar.' },
          { t: 'check', name: 'consentVoluntary', label: 'Saya paham bahwa testimoni ini sukarela dan tidak memengaruhi layanan yang sudah saya terima.' }
        ] }
    ];
  }

  function renderTestimonial() {
    if (!view.programEndedAt) return show(screenTestimonialLater(), 'testimoni');
    if (view.testimonial && view.testimonial.submittedAt) return show(screenThanks(), 'testimoni');
    var list = testiPages();
    if (!testiKey) testiKey = list[0].key;
    var i = findIndex(list, testiKey);
    var page = list[i];
    var pct = Math.round(((i + 1) / list.length) * 100);
    var remaining = list.length - i - 1;
    var cheer = remaining === 0 ? 'Langkah terakhir. Terima kasih sudah berbagi.' : 'Tinggal ' + remaining + ' langkah lagi.';
    var fields = page.items.map(function (it) { return renderItem(it, testiDraft[it.name]); }).join('');
    var body = '<h1>' + esc(page.title) + '</h1><p class="pa-note">' + esc(page.intro) + '</p>' +
      '<form id="pa-form">' + fields + submitButton(page.kind === 'testi-consent' ? 'Kirim testimoni' : 'Lanjut', i > 0 ? 'data-testi-back' : '') + '</form>';
    show(barHead('Testimoni', cheer, pct) + '<section class="pa-card">' + body + '</section>', 'testimoni');
    bindTesti(page, i, list);
  }

  function bindTesti(page, i, list) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-testi-back]'), function (btn) {
      btn.addEventListener('click', function () { testiKey = list[i - 1].key; renderTestimonial(); });
    });
    var form = document.getElementById('pa-form');
    if (!form) return;
    if (page.key === 'setuju') {
      var go = form.querySelector('button[type=submit]');
      var boxes = form.querySelectorAll('input[type=checkbox]');
      var sync = function () { go.disabled = !Array.prototype.every.call(boxes, function (c) { return c.checked; }); };
      Array.prototype.forEach.call(boxes, function (c) { c.addEventListener('change', sync); });
      sync();
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = formValues(form);
      page.items.forEach(function (it) { if (v[it.name] !== undefined) testiDraft[it.name] = v[it.name]; });
      saveDraft();
      var status = document.getElementById('pa-status');
      if (page.key !== 'setuju') {
        if (status) status.textContent = '';
        testiKey = list[i + 1].key;
        return renderTestimonial();
      }
      if (!testiDraft.text) { if (status) status.textContent = 'Tuliskan testimoni Anda terlebih dahulu.'; return; }
      if (status) status.textContent = 'Menyimpan…';
      var reflections = {};
      ['t1', 't2', 't3', 't4'].forEach(function (k) { reflections[k] = testiDraft[k] || ''; });
      save('testimonial', {
        text: testiDraft.text,
        displayChoice: testiDraft.displayChoice,
        profession: testiDraft.profession || '',
        consentPublish: testiDraft.consentPublish === true,
        consentWithdraw: testiDraft.consentWithdraw === true,
        consentVoluntary: testiDraft.consentVoluntary === true,
        reflections: reflections
      }, function () { clearDraft(); render(); });
    });
  }

  /* ---------- the client's path ---------- */

  function bindCommon() {
    Array.prototype.forEach.call(root.querySelectorAll('[data-back]'), function (btn) {
      btn.addEventListener('click', function () { pageKey = btn.getAttribute('data-back'); render(); });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-go]'), function (btn) {
      btn.addEventListener('click', function () { pageKey = btn.getAttribute('data-go'); render(); });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-next]'), function (btn) {
      btn.addEventListener('click', function () { pageKey = nextKeyAfter(pageKey); render(); });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-jump]'), function (btn) {
      btn.addEventListener('click', function () { pageKey = btn.getAttribute('data-jump'); render(); });
    });
  }

  function bindPage(page) {
    bindCommon();
    var form = document.getElementById('pa-form');
    if (page.kind === 'consent' && form) {
      var cb = form.querySelectorAll('input[type=checkbox]');
      var go = form.querySelector('button[type=submit]');
      var sync = function () { go.disabled = !(cb[0].checked && cb[1].checked); };
      Array.prototype.forEach.call(cb, function (c) { c.addEventListener('change', sync); });
    }
    Array.prototype.forEach.call(root.querySelectorAll('input[data-wheel]'), function (el) { el.addEventListener('change', refreshWheel); });
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('pa-status');
      var req = requestFor(page, formValues(form));
      if (status) status.textContent = 'Menyimpan…';
      save(req.step, req.data, function () { pageKey = nextKeyAfter(page.key); render(); });
    });
  }

  function render() {
    if (TESTIMONI) return renderTestimonial();
    if (!pageKey) pageKey = resumeKey();
    if (pageKey === 'welcome') { show(screenWelcome(), 'persetujuan'); return bindCommon(); }
    if (pageKey === 'done') { show(screenDone(), 'harapan'); return bindCommon(); }
    var list = pages(), i = findIndex(list, pageKey);
    if (i < 0) { pageKey = resumeKey(); return render(); }
    show(screenPage({ page: list[i], index: i, list: list }), list[i].g);
    bindPage(list[i]);
  }

  fetch(API, { credentials: 'same-origin' }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (b) { return { ok: r.ok, body: b }; });
  }).then(function (res) {
    if (!res.ok) return inactive(res.body.message || 'Tautan ini tidak aktif. Silakan hubungi Sunil Tolani.');
    view = res.body.view;
    // The server is the source of truth: a finished pre-assessment always lands on the finish screen.
    if (view.status === 'completed') pageKey = 'done';
    render();
  }).catch(function () {
    inactive('Halaman belum bisa dimuat. Silakan muat ulang halaman ini.');
  });
})();
