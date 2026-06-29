    /* ===== DATA ===== */
    var donations = [
      { id: 1, name: 'Anónimo', email: 'anon@mail.com', wa: '+58411111111', amount: 30, method: 'USDT', date: '27 jun', status: 'pending' },
      { id: 2, name: 'José Pérez', email: 'jose@mail.com', wa: '+58422222222', amount: 80, method: 'Transferencia', date: '27 jun', status: 'pending' },
      { id: 3, name: 'María González', email: 'maria@mail.com', wa: '+58433333333', amount: 50, method: 'Pago Móvil', date: '26 jun', status: 'approved' },
      { id: 4, name: 'Anónimo', email: 'anon2@mail.com', wa: '+58444444444', amount: 20, method: 'BTC', date: '26 jun', status: 'approved' },
      { id: 5, name: 'Carlos Morales', email: 'carlos@mail.com', wa: '+58455555555', amount: 100, method: 'Binance', date: '26 jun', status: 'approved' },
      { id: 6, name: 'Luisa Vargas', email: 'luisa@mail.com', wa: '+58466666666', amount: 25, method: 'Pago Móvil', date: '25 jun', status: 'pending' },
      { id: 7, name: 'Roberto Silva', email: 'rob@mail.com', wa: '+58477777777', amount: 15, method: 'USDT', date: '25 jun', status: 'rejected' },
      { id: 8, name: 'Ana Linares', email: 'ana@mail.com', wa: '+58488888888', amount: 200, method: 'Transferencia', date: '24 jun', status: 'pending' },
    ];
    var phases = [{ name: 'Fase 1 · Suministros esenciales', pct: 68, meta: 8000 }, { name: 'Fase 2 · Fabricación de mobiliario', pct: 21, meta: 15000 }];
    var gallery = [{ e: '📦', c: 'Entregas' }, { e: '🍱', c: 'Entregas' }, { e: '👥', c: 'Voluntarios' }, { e: '🏗️', c: 'Reconstrucción' }, { e: '💊', c: 'Entregas' }, { e: '🎥', c: 'Videos' }, { e: '🤝', c: 'Voluntarios' }, { e: '🏠', c: 'Reconstrucción' }];
    var testimonios = [{ e: '🍽️', n: 'Familia Rodríguez · Caracas', t: '"No teníamos para comer tres veces al día. Hoy nuestros hijos van a la escuela con el estómago lleno."' }, { e: '💊', n: 'Pedro Alcántara · Maracaibo', t: '"Mi madre necesitaba insulina. Gracias a las donaciones, hoy está bien y sonríe."' }, { e: '🏠', n: 'Ana Linares · Valencia', t: '"El techo se cayó en las lluvias. Con los materiales reconstruimos nuestra casa en dos semanas."' }];
    var faqs = [{ q: '¿Cómo se usan las donaciones?', a: 'Cada donación se destina directamente a las fases del proyecto: alimentos, agua, medicinas y materiales. Publicamos el desglose mensual de gastos.' }, { q: '¿Cómo puedo verificar el proyecto?', a: 'Todas las donaciones aprobadas aparecen en el listado público de transparencia. Publicamos fotos, videos y reportes de cada entrega.' }, { q: '¿Qué ocurre con mi comprobante?', a: 'Tu comprobante es revisado de forma privada por nuestro equipo. Una vez aprobado, recibirás confirmación por WhatsApp y correo. Los comprobantes nunca se hacen públicos.' }, { q: '¿Puedo donar de forma anónima?', a: 'Sí. El nombre es completamente opcional. Si decides no indicarlo, aparecerás como "Anónimo".' }, { q: '¿Recibiré un recibo oficial?', a: 'Sí. Una vez aprobada tu donación recibirás un recibo en PDF al correo registrado.' }];
    var users = [{ i: 'AD', c: '#0A4DFF', n: 'Administrador', e: 'admin@reconstruyendo.ve', r: 'admin' }, { i: 'ED', c: '#FFC857', n: 'Editor Principal', e: 'editor@reconstruyendo.ve', r: 'editor' }, { i: 'SV', c: '#28C76F', n: 'Supervisor Operativo', e: 'super@reconstruyendo.ve', r: 'super' }];
    var currentProofId = null;
    var approvedCount = 836;
    var totalRaised = 14820;

    /* ===== NAVIGATION ===== */
    function scrollTo(id) { document.getElementById(id).scrollIntoView({ behavior: 'smooth' }) }
    function showAdminLogin() { document.getElementById('login-overlay').style.display = 'flex' }
    function doLogin() {
      if (document.getElementById('l-user').value === 'admin' && document.getElementById('l-pass').value === 'admin123') {
        document.getElementById('login-overlay').style.display = 'none';
        document.getElementById('view-landing').classList.remove('active');
        var av = document.getElementById('admin-view');
        av.style.display = 'flex'; av.classList.add('active');
        initAdmin();
      } else toast('Credenciales incorrectas', 'e');
    }
    function doLogout() {
      document.getElementById('admin-view').style.display = 'none';
      document.getElementById('admin-view').classList.remove('active');
      document.getElementById('view-landing').classList.add('active');
    }
    function switchToLanding() { doLogout() }

    /* ===== LANDING LOGIC ===== */
    function openDonModal() { document.getElementById('don-overlay').classList.add('open'); document.getElementById('don-form').style.display = ''; document.getElementById('don-success').style.display = 'none' }
    function closeDonModal() { document.getElementById('don-overlay').classList.remove('open') }
    document.getElementById('don-overlay').addEventListener('click', function (e) { if (e.target === this) closeDonModal() })
    function selMethod(btn) { document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('on')); btn.classList.add('on') }
    function submitDon() {
      var e = document.getElementById('f-email').value, w = document.getElementById('f-wa').value, a = document.getElementById('f-amount').value, t = document.getElementById('f-terms').checked;
      if (!e || !w || !a) { toast('Por favor completa los campos obligatorios', 'e'); return }
      if (!t) { toast('Debes aceptar los términos', 'e'); return }
      var nm = document.getElementById('f-name').value || 'Anónimo';
      var method = document.querySelector('.method-btn.on').textContent.trim().replace(/^[^\s]+\s/, '');
      donations.unshift({ id: Date.now(), name: nm, email: e, wa: w, amount: parseFloat(a), method: method, date: 'Hoy', status: 'pending' });
      document.getElementById('don-form').style.display = 'none';
      document.getElementById('don-success').style.display = 'block';
      updatePendBadge();
      if (document.getElementById('don-tbl')) renderDonTable();
      if (document.getElementById('dash-tbl')) renderDashTable();
      toast('📥 Donación recibida — notificando al administrador', 's');
    }

    /* FAQ landing */
    function buildFaq() {
      var el = document.getElementById('faq-list');
      el.innerHTML = faqs.map((f, i) => `<div class="faq-item"><div class="faq-q" onclick="toggleFaq(this)"><span>${f.q}</span><span class="faq-ico">+</span></div><div class="faq-a">${f.a}</div></div>`).join('');
    }
    function toggleFaq(el) { var item = el.parentElement; var was = item.classList.contains('open'); document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open')); if (!was) item.classList.add('open') }

    /* Public transparency table */
    function buildPublicTrans() {
      var app = donations.filter(d => d.status === 'approved');
      document.getElementById('public-trans').innerHTML = app.map(d => `<tr><td>${d.date}</td><td>${d.name}</td><td><strong>$${d.amount} USD</strong></td><td>${d.method}</td><td><span class="badge-ok">✅ Aprobado</span></td></tr>`).join('');
    }

    /* Counter animation */
    function animCounters() {
      [{ id: 'cnt1', val: 12500 }, { id: 'cnt2', val: 840 }, { id: 'cnt3', val: 18 }].forEach(function (c) {
        var el = document.getElementById(c.id), target = c.val, start = 0, dur = 1800, step = 16, inc = target / (dur / step);
        var t = setInterval(function () {
          start += inc; if (start >= target) { start = target; clearInterval(t) }
          el.textContent = (c.val >= 1000 ? '+' : '') + Math.floor(start).toLocaleString('es');
        }, step);
      });
    }

    /* ===== ADMIN LOGIC ===== */
    function aPage(name, el) {
      document.querySelectorAll('.apage').forEach(p => p.classList.remove('on'));
      document.getElementById('apage-' + name).classList.add('on');
      document.querySelectorAll('.a-item').forEach(n => n.classList.remove('on'));
      if (el) el.classList.add('on');
      var titles = { dashboard: 'Dashboard', donations: 'Gestión de Donaciones', phases: 'Gestión de Fases', gallery: 'Galería de Impacto', testimonials: 'Testimonios', 'faq-admin': 'Preguntas Frecuentes', users: 'Usuarios', settings: 'Configuración' };
      document.getElementById('a-title').textContent = titles[name] || name;
    }
    function pendCount() { return donations.filter(d => d.status === 'pending').length }
    function updatePendBadge() { var c = pendCount(); document.getElementById('pend-cnt').textContent = c; var dpv = document.getElementById('dash-pend-val'); if (dpv) dpv.textContent = c; }

    function statusBadge(s) {
      if (s === 'pending') return '<span class="bdg bdg-pend">⏳ Pendiente</span>';
      if (s === 'approved') return '<span class="bdg bdg-ok">✅ Aprobada</span>';
      return '<span class="bdg bdg-rej">❌ Rechazada</span>';
    }

    function renderDonTable() {
      var fs = document.getElementById('fs').value, fm = document.getElementById('fm').value;
      var list = donations.filter(d => (fs === 'all' || d.status === fs) && (fm === 'all' || d.method === fm));
      document.getElementById('don-tbl').innerHTML = list.map(d => `<tr>
    <td><span class="av">${d.name[0]}</span>${d.name}</td>
    <td><strong>$${d.amount} USD</strong></td><td>${d.method}</td>
    <td style="color:var(--amuted)">${d.date}</td>
    <td><button class="ab ab-ghost" style="font-size:10px;padding:4px 9px" onclick="viewProof(${d.id})">👁️ Ver</button></td>
    <td>${statusBadge(d.status)}</td>
    <td><div class="act-row">
      ${d.status === 'pending' ? `<button class="ab ab-green" style="font-size:10px;padding:4px 8px" onclick="quickAct(${d.id},'approve')">✅</button><button class="ab ab-red" style="font-size:10px;padding:4px 8px" onclick="quickAct(${d.id},'reject')">❌</button>` : ''}
      <button class="ab ab-ghost" style="font-size:10px;padding:4px 8px" onclick="quickAct(${d.id},'delete')">🗑️</button>
    </div></td></tr>`).join('');
    }

    function renderDashTable() {
      var pending = donations.filter(d => d.status === 'pending').slice(0, 5);
      document.getElementById('dash-tbl').innerHTML = pending.map(d => `<tr>
    <td><span class="av">${d.name[0]}</span>${d.name}</td>
    <td><strong>$${d.amount} USD</strong></td><td>${d.method}</td>
    <td style="color:var(--amuted)">${d.date}</td>
    <td><div class="act-row">
      <button class="ab ab-ghost" style="font-size:10px" onclick="viewProof(${d.id})">👁️ Comprobante</button>
      <button class="ab ab-green" style="font-size:10px" onclick="quickAct(${d.id},'approve')">✅ Aprobar</button>
      <button class="ab ab-red" style="font-size:10px" onclick="quickAct(${d.id},'reject')">❌ Rechazar</button>
    </div></td></tr>`).join('');
    }

    function viewProof(id) {
      var d = donations.find(x => x.id === id); if (!d) return;
      currentProofId = id;
      document.getElementById('proof-sub').textContent = d.name + ' · $' + d.amount + ' USD · ' + d.method;
      document.getElementById('proof-meta').innerHTML = `
    <div class="pm-item"><label>Donante</label><span>${d.name}</span></div>
    <div class="pm-item"><label>Monto</label><span style="color:var(--sky)">$${d.amount} USD</span></div>
    <div class="pm-item"><label>Método</label><span>${d.method}</span></div>
    <div class="pm-item"><label>WhatsApp</label><span>${d.wa}</span></div>
    <div class="pm-item"><label>Correo</label><span>${d.email}</span></div>
    <div class="pm-item"><label>Fecha</label><span>${d.date}</span></div>`;
      document.getElementById('proof-modal').classList.add('open');
    }
    function closeProof() { document.getElementById('proof-modal').classList.remove('open'); currentProofId = null }
    function proofAction(action) { if (currentProofId) quickAct(currentProofId, action); closeProof() }

    function quickAct(id, action) {
      var d = donations.find(x => x.id === id); if (!d) return;
      if (action === 'approve') {
        d.status = 'approved';
        approvedCount++; totalRaised += d.amount;
        var av = document.getElementById('dash-appr-val'); if (av) av.textContent = approvedCount;
        var tr = document.getElementById('total-raised'); if (tr) tr.textContent = '$' + totalRaised.toLocaleString('es');
        // update landing phases slightly
        phases[0].pct = Math.min(100, phases[0].pct + 1);
        syncPhases();
        syncPublicTrans();
        var pc = document.getElementById('pubcnt'); if (pc) pc.textContent = '+' + approvedCount;
        toast('✅ Aprobada — WhatsApp y correo enviados al donante', 's');
      } else if (action === 'reject') { d.status = 'rejected'; toast('❌ Donación rechazada', 'e') }
      else if (action === 'delete') { donations = donations.filter(x => x.id !== id); toast('🗑️ Registro eliminado', 'i') }
      updatePendBadge();
      renderDonTable(); renderDashTable();
    }

    function syncPhases() {
      // sync landing bars
      ['p1bar', 'p2bar'].forEach((id, i) => { var el = document.getElementById(id); if (el) el.style.width = phases[i].pct + '%'; });
      ['p1lbl', 'p2lbl'].forEach((id, i) => { var el = document.getElementById(id); if (el) el.textContent = phases[i].pct + '%'; });
      // sync admin bars
      ['dp1-bar', 'dp2-bar'].forEach((id, i) => { var el = document.getElementById(id); if (el) el.style.width = phases[i].pct + '%'; });
      ['dp1-lbl', 'dp2-lbl'].forEach((id, i) => { var el = document.getElementById(id); if (el) el.textContent = phases[i].pct + '%'; });
      renderPhases();
    }
    function syncPublicTrans() { buildPublicTrans() }

    function renderPhases() {
      var el = document.getElementById('phases-admin'); if (!el) return;
      el.innerHTML = phases.map((p, i) => `<div class="ph-row">
    <span class="ph-rname">${p.name}</span>
    <div class="ph-mini"><div class="ph-mini-fill" id="phfill${i}" style="width:${p.pct}%"></div></div>
    <input class="ph-inp" type="number" value="${p.pct}" min="0" max="100" onchange="updatePhase(this,${i})"/>
    <span class="ph-pct" id="phval${i}">${p.pct}%</span>
    <span style="font-size:10px;color:var(--amuted)">Meta: $${p.meta.toLocaleString()}</span>
    <button class="ab ab-ghost" style="font-size:10px" onclick="toast('✏️ Editor disponible en producción','i')">✏️</button>
    <button class="ab ab-red" style="font-size:10px" onclick="toast('🗑️ Fase eliminada','e')">🗑️</button>
  </div>`).join('');
    }
    function updatePhase(inp, i) {
      var v = Math.min(100, Math.max(0, parseInt(inp.value) || 0));
      phases[i].pct = v;
      document.getElementById('phval' + i).textContent = v + '%';
      document.getElementById('phfill' + i).style.width = v + '%';
      syncPhases();
      toast('✅ Progreso actualizado a ' + v + '%', 's');
    }

    function renderGallery() {
      var el = document.getElementById('gal-grid'); if (!el) return;
      el.innerHTML = gallery.map((g, i) => `<div class="gal-item">
    <div class="gal-face">${g.e}</div>
    <span class="gal-cat-tag">${g.c}</span>
    <div class="gal-ov"><button class="ab ab-red" style="font-size:10px;padding:3px 8px" onclick="removeGal(${i})">🗑️</button></div>
  </div>`).join('');
    }
    function removeGal(i) { gallery.splice(i, 1); renderGallery(); toast('🗑️ Imagen eliminada', 'i') }

    function renderTestAdmin() {
      var el = document.getElementById('test-admin'); if (!el) return;
      el.innerHTML = testimonios.map((t, i) => `<div class="test-arow">
    <span class="te">${t.e}</span>
    <div class="ti"><div class="tn">${t.n}</div><div class="tt">${t.t}</div></div>
    <div class="act-row">
      <button class="ab ab-ghost" style="font-size:10px" onclick="toast('✏️ Editor disponible','i')">✏️</button>
      <button class="ab ab-red" style="font-size:10px" onclick="removeTest(${i})">🗑️</button>
    </div>
  </div>`).join('');
    }
    function removeTest(i) { testimonios.splice(i, 1); renderTestAdmin(); toast('🗑️ Testimonio eliminado', 'i') }

    function renderFaqAdmin() {
      var el = document.getElementById('faq-admin'); if (!el) return;
      el.innerHTML = faqs.map((f, i) => `<div class="faq-arow">
    <span style="font-size:14px;color:var(--amuted);cursor:grab">⠿</span>
    <span class="fq">${f.q}</span>
    <div class="act-row">
      <button class="ab ab-ghost" style="font-size:10px" onclick="toast('✏️ Editor FAQ disponible','i')">✏️</button>
      <button class="ab ab-red" style="font-size:10px" onclick="removeFaq(${i})">🗑️</button>
    </div>
  </div>`).join('');
    }
    function removeFaq(i) { faqs.splice(i, 1); renderFaqAdmin(); toast('🗑️ Pregunta eliminada', 'i') }

    function renderUsers() {
      var el = document.getElementById('users-admin'); if (!el) return;
      var rl = { 'admin': 'r-admin', 'editor': 'r-editor', 'super': 'r-super' };
      var rn = { 'admin': 'Administrador', 'editor': 'Editor', 'super': 'Supervisor' };
      el.innerHTML = users.map((u, i) => `<div class="user-arow">
    <div class="u-av" style="background:${u.c}22;color:${u.c}">${u.i}</div>
    <div class="u-inf"><div class="u-nm">${u.n}</div><div class="u-em">${u.e}</div></div>
    <span class="rbdg ${rl[u.r]}">${rn[u.r]}</span>
    <div class="act-row">
      <button class="ab ab-ghost" style="font-size:10px" onclick="toast('✏️ Editar permisos','i')">✏️</button>
      ${i > 0 ? `<button class="ab ab-red" style="font-size:10px" onclick="removeUser(${i})">🗑️</button>` : ''}
    </div>
  </div>`).join('');
    }
    function removeUser(i) { users.splice(i, 1); renderUsers(); toast('🗑️ Usuario eliminado', 'i') }

    function renderMiniChart() {
      var el = document.getElementById('mini-bars'); if (!el) return;
      var data = [12, 18, 8, 22, 30, 15, 25, 40, 18, 32, 28, 45, 20, 38], max = Math.max(...data);
      el.innerHTML = data.map((v, i) => `<div class="mbar ${i === data.length - 1 ? 'hi' : ''}" style="height:${Math.round(v / max * 100)}%" title="${v} donaciones"></div>`).join('');
    }

    /* ===== TOAST ===== */
    function toast(msg, type) {
      var el = document.getElementById('toast-el');
      el.textContent = msg; el.className = 'toast ' + type;
      setTimeout(() => el.classList.add('show'), 10);
      setTimeout(() => el.classList.remove('show'), 3200);
    }

    /* ===== INIT ===== */
    function initAdmin() {
      renderDonTable(); renderDashTable(); renderPhases();
      renderGallery(); renderTestAdmin(); renderFaqAdmin();
      renderUsers(); renderMiniChart();
    }
    function initLanding() {
      buildFaq(); buildPublicTrans(); animCounters();
    }
    initLanding();