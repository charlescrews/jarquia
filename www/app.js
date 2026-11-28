/* Jarquía · parte 1: app instalable para enseñar en directo.
   Todo se guarda solo en este móvil (localStorage). No hay servidor ni llamadas a terceros.
   Todo texto que viene del usuario pasa por esc() antes de entrar en el HTML. */
'use strict';
(() => {
const VERSION = '1.0.0';
const KEY = 'jarquia-v1';

/* ---------- dibujos de las frutas ---------- */
const ICONS = {
mango:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M33 9c3-4 9-5 12-3-4 1-7 3-9 7z" fill="#2f7d32"/><path d="M32 12c13 0 22 12 20 26-2 13-12 20-23 18-10-2-17-10-16-22 1-13 8-22 19-22z" fill="url(#g-mango)"/><ellipse cx="25" cy="25" rx="5" ry="8" fill="#fff" opacity=".28" transform="rotate(25 25 25)"/></svg>',
aguacate:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c7 0 10 9 13 17 4 9 8 14 8 21 0 10-9 15-21 15S11 54 11 44c0-7 4-12 8-21 3-8 6-17 13-17z" fill="url(#g-agua)"/><path d="M31 30c6 0 10 5 10 11s-4 10-10 10-10-4-10-10 4-11 10-11z" fill="#d7e59a"/><circle cx="31" cy="42" r="6" fill="#7a4a24"/><path d="M33 4l2-3" stroke="#5a3a1a" stroke-width="3"/></svg>',
chirimoya:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12c12 0 20 8 20 20 0 14-10 24-20 26-10-2-20-12-20-26 0-12 8-20 20-20z" fill="url(#g-chiri)"/><g fill="none" stroke="#557a2a" stroke-width="2" opacity=".7"><path d="M20 26q6 5 12 0q6 5 12 0"/><path d="M17 36q7 5 15 0q7 5 15 0"/><path d="M20 46q6 5 12 0q6 5 12 0"/></g><path d="M32 12l1-6" stroke="#5a3a1a" stroke-width="3"/></svg>',
nispero:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="38" r="14" fill="url(#g-nisp)"/><circle cx="42" cy="34" r="14" fill="url(#g-nisp)"/><path d="M38 22l2-4 2 4" stroke="#6b3d10" stroke-width="2" fill="none"/><path d="M30 18c4-8 14-10 18-8-6 1-11 4-14 10z" fill="#2f7d32"/><circle cx="37" cy="29" r="3" fill="#fff" opacity=".35"/></svg>',
pitaya:'<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="36" rx="18" ry="21" fill="url(#g-pita)"/><g fill="#7cc142"><path d="M14 30l-8-6 10 1z"/><path d="M50 30l8-6-10 1z"/><path d="M20 50l-7 6 10-3z"/><path d="M44 50l7 6-10-3z"/><path d="M32 15l-4-10 6 8z"/><path d="M26 34l-6-4 7 0z"/><path d="M38 40l6-4-7 0z"/></g></svg>',
maracuya:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="36" r="20" fill="url(#g-mara)"/><g fill="#c9a6d8" opacity=".6"><circle cx="24" cy="30" r="1.6"/><circle cx="38" cy="26" r="1.6"/><circle cx="42" cy="40" r="1.6"/><circle cx="28" cy="44" r="1.6"/><circle cx="33" cy="35" r="1.6"/></g><path d="M32 16l3-8" stroke="#3f6b1f" stroke-width="3"/><circle cx="25" cy="27" r="4" fill="#fff" opacity=".25"/></svg>',
papaya:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6c9 0 13 10 14 22 1 15-5 30-14 30S17 43 18 28C19 16 23 6 32 6z" fill="url(#g-papa)"/><path d="M28 10c2 10 1 26-2 40" stroke="#c96a10" stroke-width="2" fill="none" opacity=".5"/><path d="M30 6c0-3 4-3 4 0" stroke="#3f6b1f" stroke-width="3" fill="none"/></svg>',
lichi:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="36" r="19" fill="url(#g-lichi)"/><g fill="#7d0f16" opacity=".55"><circle cx="24" cy="30" r="2"/><circle cx="32" cy="26" r="2"/><circle cx="40" cy="31" r="2"/><circle cx="27" cy="39" r="2"/><circle cx="36" cy="40" r="2"/><circle cx="31" cy="48" r="2"/><circle cx="43" cy="44" r="2"/></g><path d="M32 17l-2-8" stroke="#5a3a1a" stroke-width="3"/></svg>'};
const TABS = [['inicio','Inicio','<path d="M4 12l8-7 8 7v8h-5v-5H9v5H4z"/>'],['cosecha','Cosecha','<path d="M3 9h18l-2 11H5z"/><path d="M8 9l4-5 4 5" fill="none" stroke="currentColor" stroke-width="2"/>'],['pedidos','Pedidos','<path d="M6 3h12v18H6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" stroke-width="2"/>'],['vender','Vender','<path d="M3 11l15-7v16L3 13z"/><path d="M6 13l2 7h3l-2-6"/>'],['mas','Más','<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>']];

/* ---------- catálogo: frutas subtropicales de la Axarquía ---------- */
const P = [
{id:'hass',f:'Aguacate',v:'Hass',k:'aguacate',caja:4,part:4.2,neg:3.4,coste:1.9,al:['hass','has','jas']},
{id:'lamb',f:'Aguacate',v:'Lamb Hass',k:'aguacate',caja:4,part:4.0,neg:3.2,coste:1.8,al:['lamb','lam']},
{id:'osteen',f:'Mango',v:'Osteen',k:'mango',caja:4,part:3.2,neg:2.6,coste:1.4,al:['osteen','ostin','osten']},
{id:'keitt',f:'Mango',v:'Keitt',k:'mango',caja:4,part:3.5,neg:2.8,coste:1.4,al:['keitt','keit','queit']},
{id:'kent',f:'Mango',v:'Kent',k:'mango',caja:4,part:3.4,neg:2.7,coste:1.4,al:['kent','ken']},
{id:'chiri',f:'Chirimoya',v:'Fino de Jete',k:'chirimoya',caja:3,part:3.8,neg:3.0,coste:1.6,al:['chirimoya','chirimoyas','chirimolla','jete']},
{id:'nisp',f:'Níspero',v:'Algerie',k:'nispero',caja:3,part:3.0,neg:2.4,coste:1.3,al:['nispero','nisperos','algerie']},
{id:'pita',f:'Pitaya',v:'Roja',k:'pitaya',caja:3,part:6.5,neg:5.2,coste:2.8,al:['pitaya','pitahaya','pitalla']},
{id:'mara',f:'Maracuyá',v:'Morado',k:'maracuya',caja:2,part:9.0,neg:7.0,coste:3.5,al:['maracuya','maracuyas','parchita','pasion']},
{id:'papa',f:'Papaya',v:'',k:'papaya',caja:5,part:3.0,neg:2.4,coste:1.2,al:['papaya','papayas']},
{id:'lichi',f:'Lichi',v:'',k:'lichi',caja:2,part:8.0,neg:6.5,coste:3.2,al:['lichi','litchi','lichis']}];
const FRUTAS = [...new Set(P.map(p => p.k))];
const ENTREGAS = ['Recogida en la finca','Reparto propio','Ruta compartida con vecinos'];
const DEMOS = ['treinta cajas de hass de la finca de arriba','veinte cajas de quei de la de arriba','pues lo de siempre, lo de allí'];
const zeroStock = () => Object.fromEntries(P.map(p => [p.id, 0]));

const sample = () => ({v:1, farmer:{n:'Antonio', pueblo:'Benamargosa'},
  fincas:[{id:'f1',n:'Finca de arriba',al:['arriba']},{id:'f2',n:'Huerta del río',al:['rio','abajo']}],
  clients:[{id:'higuera',n:'Restaurante La Higuera',t:'neg',z:'Torre del Mar',tel:''},{id:'mari',n:'Frutería Mari',t:'neg',z:'Vélez-Málaga',tel:''},{id:'costa',n:'Distribuciones Costa SL',t:'neg',z:'Málaga',tel:''},{id:'ana',n:'Ana López',t:'part',z:'Rincón de la Victoria',tel:''},{id:'pepe',n:'Pepe y Carmen',t:'part',z:'Benamargosa',tel:''}],
  stock:{...zeroStock(), hass:640, keitt:48, chiri:210, pita:36, mara:22, papa:90},
  orders:[{id:101,c:'higuera',items:[{p:'chiri',kg:9,pr:3.0},{p:'hass',kg:8,pr:3.4}],st:'nuevo',e:1,d:'hoy'},
    {id:100,c:'mari',items:[{p:'hass',kg:40,pr:3.4}],st:'aceptado',e:0,d:'ayer'},
    {id:99,c:'costa',items:[{p:'hass',kg:240,pr:3.4}],st:'entregado',e:1,d:'25 nov'},
    {id:98,c:'pepe',items:[{p:'chiri',kg:3,pr:3.8},{p:'mara',kg:2,pr:9.0}],st:'entregado',e:0,d:'24 nov'},
    {id:97,c:'ana',items:[{p:'keitt',kg:4,pr:3.5}],st:'cobrado',e:2,d:'21 nov'}],
  hist:{osteen:{kg:1240,eur:3720},keitt:{kg:860,eur:2750},hass:{kg:300,eur:1100},chiri:{kg:120,eur:430}},
  prev:{costa:260},
  offer:{hass:true,chiri:true,keitt:true,papa:true,mara:true}, prices:{}, ent:[true,true,true],
  log:[], nextId:102, demoVoice:false, micNote:false, demoIdx:0, isSample:true});
const blank = (n, pueblo) => ({v:1, farmer:{n:n||'', pueblo:pueblo||''},
  fincas:[{id:'f1',n:'Finca de arriba',al:['arriba']},{id:'f2',n:'Huerta del río',al:['rio','abajo']}],
  clients:[], stock:zeroStock(), orders:[], hist:{}, prev:{}, offer:{}, prices:{}, ent:[true,true,false],
  log:[], nextId:1, demoVoice:false, micNote:false, demoIdx:0, isSample:false});

let S = null;

/* ---------- utilidades ---------- */
const $ = id => document.getElementById(id);
const view = $('view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prod = id => P.find(p => p.id === id);
const cli = id => S.clients.find(c => c.id === id) || {id, n:'Cliente borrado', t:'part', z:'', tel:''};
const finca = id => S.fincas.find(f => f.id === id) || S.fincas[0];
const name = p => p.v ? p.f + ' ' + p.v : p.f;
const eur = n => n.toLocaleString('es-ES', {style:'currency', currency:'EUR'});
const num = n => n.toLocaleString('es-ES', {maximumFractionDigits:1});
const price = (p, t) => (S.prices[p.id] && S.prices[p.id][t] != null) ? S.prices[p.id][t] : p[t];
const tot = o => { const base = o.items.reduce((a, i) => a + i.kg * i.pr, 0); const comp = cli(o.c).t === 'neg' ? Math.round(base * 12) / 100 : 0; return {base, comp, total:base + comp, kg:o.items.reduce((a, i) => a + i.kg, 0)}; };
const clean = (s, max) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max || 80);
const today = () => new Date().toLocaleDateString('es-ES', {day:'numeric', month:'short'});
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('No se ha podido guardar en este móvil'); } }
function load(){ try { const d = JSON.parse(localStorage.getItem(KEY)); return valid(d) ? d : null; } catch (e) { return null; } }
function valid(d){ return d && d.v === 1 && d.farmer && Array.isArray(d.fincas) && Array.isArray(d.clients) && d.stock && Array.isArray(d.orders); }
const waPhone = t => { const d = String(t || '').replace(/\D/g, ''); if (!d) return ''; return d.length === 9 ? '34' + d : d; };
const waLink = (msg, tel) => 'https://wa.me/' + (waPhone(tel) || '') + '?text=' + encodeURIComponent(msg);

/* ---------- entender lo que se dice o se escribe ---------- */
const NUMS = {un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,ciento:100,doscientos:200,trescientos:300,cuatrocientos:400,quinientos:500};
const STOP = new Set(['de','la','las','los','el','del','en','y','con','hoy','he','cogido','recogido','caja','cajas','kilo','kilos','kg','finca','huerta','pues','que','lo','siempre','alli','aqui','una','unos','unas','para','mas','arriba','rio','abajo','esta','este','son','tengo']);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').replace(/\s+/g, ' ').trim();
const simp = s => s.replace(/qu/g, 'k').replace(/c(?=[aou])/g, 'k').replace(/z/g, 's').replace(/ll/g, 'y').replace(/h/g, '').replace(/(.)\1+/g, '$1');
function lev(a, b){ const m = a.length, n = b.length, d = Array.from({length:m + 1}, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[m][n]; }
function parse(text){
  const t = norm(text), w = t.split(' ');
  let n = null;
  for (let i = 0; i < w.length && n == null; i++) {
    if (/^\d+([.,]\d+)?$/.test(w[i])) { n = parseFloat(w[i].replace(',', '.')); break; }
    if (NUMS[w[i]] != null) { n = NUMS[w[i]]; if (w[i+1] === 'y' && NUMS[w[i+2]] < 10) n += NUMS[w[i+2]]; }
  }
  const unit = /\bkilo|\bkg\b/.test(t) ? 'kg' : 'cajas';
  const fincaAl = S.fincas.find(f => (f.al || []).some(a => w.includes(a)) || norm(f.n).split(' ').filter(x => x.length > 3 && !STOP.has(x)).some(x => w.includes(x)));
  const sc = {};
  for (const word of w) {
    if (word.length < 3 || STOP.has(word) || /^\d/.test(word) || NUMS[word] != null) continue;
    const sw = simp(word);
    for (const p of P) for (const a of p.al) { const sa = simp(a); const s = 1 - lev(sw, sa) / Math.max(sw.length, sa.length); if (s > (sc[p.id] || 0)) sc[p.id] = s; }
    if (/^aguacates?$|^mangos?$/.test(word)) { const k = word.startsWith('agua') ? 'aguacate' : 'mango'; P.filter(p => p.k === k).forEach(p => { sc[p.id] = Math.max(sc[p.id] || 0, .7); }); }
  }
  const r = Object.entries(sc).filter(([, s]) => s >= .55).sort((a, b) => b[1] - a[1]);
  let mode = 'none', opts = [];
  if (r.length && r[0][1] >= .9 && (!r[1] || r[1][1] < r[0][1] - .15)) mode = 'ok';
  else if (r.length) { mode = 'dudas'; opts = r.slice(0, 3).map(x => x[0]); }
  return {text, n, unit, finca:(fincaAl || S.fincas[0]).id, p:mode === 'ok' ? r[0][0] : null, mode, opts, score:mode === 'ok' ? 2 : mode === 'dudas' ? 1 : 0};
}
const bestOf = alts => alts.filter(Boolean).map(a => ({a, r:parse(a)})).sort((x, y) => y.r.score - x.r.score)[0];

/* ---------- vistas ---------- */
const route = () => (location.hash || '#inicio').slice(1);
const mic = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 18v4M8 22h8" stroke="currentColor" stroke-width="2"/></svg>`;
function render(){
  const r = route(), buyer = r === 'cliente';
  $('tabs').hidden = buyer;
  const nuevos = S.orders.filter(o => o.st === 'nuevo').length;
  $('tabs').innerHTML = TABS.map(([id, l, ic]) => `<a href="#${id}"${r === id ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ic}</svg>${l}${id === 'pedidos' && nuevos ? `<span class="badge">${nuevos}</span>` : ''}</a>`).join('');
  $('who').textContent = buyer ? 'Vista previa del cliente' : [S.farmer.n, S.farmer.pueblo].filter(Boolean).join(' · ');
  view.innerHTML = ({inicio:vInicio, cosecha:vCosecha, pedidos:vPedidos, vender:vVender, mas:vMas, cliente:vCliente}[r] || vInicio)();
  view.querySelectorAll('.bar[data-w]').forEach(b => { b.style.width = b.dataset.w + '%'; });
  if (buyer) buyerTotal();
  view.scrollTop = 0;
}
function greeting(){ const h = new Date().getHours(); return h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; }
function vInicio(){
  const disp = Object.values(S.stock).reduce((a, b) => a + b, 0);
  const nuevos = S.orders.filter(o => o.st === 'nuevo').length;
  const deben = S.orders.filter(o => o.st === 'entregado').reduce((a, o) => a + tot(o).total, 0);
  const top = P.filter(p => S.stock[p.id] > 0).sort((a, b) => S.stock[b.id] - S.stock[a.id]);
  return `<h1 class="title">${greeting()}${S.farmer.n ? ', ' + esc(S.farmer.n) : ''}</h1>
  <div class="stats"><div class="stat"><b>${num(disp)} kg</b><span>para vender</span></div><div class="stat"><b>${nuevos}</b><span>pedido${nuevos === 1 ? '' : 's'} nuevo${nuevos === 1 ? '' : 's'}</span></div><div class="stat"><b>${eur(deben).replace(',00', '')}</b><span>te deben</span></div></div>
  <button class="big main" type="button" data-go="cosecha">${mic(44)}<span>Apuntar cosecha<small>Hablando o escribiendo</small></span></button>
  <button class="big" type="button" data-go="pedidos">${ICONS.chirimoya}<span>Ver pedidos<small>${nuevos ? `Tienes ${nuevos} por aceptar` : 'Todo al día'}</small></span></button>
  <button class="big" type="button" data-go="vender">${ICONS.aguacate}<span>Vender esta semana<small>Manda tu oferta por WhatsApp</small></span></button>
  <h2 class="h2">En el almacén</h2>
  ${top.length ? top.map(p => `<div class="row"><span class="ico">${ICONS[p.k]}</span><span class="grow">${name(p)}</span><span class="num">${num(S.stock[p.id])} kg</span></div>`).join('') : '<p class="muted">Vacío. Apunta lo que coges y aparecerá aquí.</p>'}`;
}
function vCosecha(){
  return `<h1 class="title">Apuntar cosecha</h1><p class="sub">Di lo que has cogido, como se lo dirías a un vecino.</p>
  <button class="mic" type="button" id="micBtn" aria-label="Pulsa y habla">${mic(64)}</button>
  <p class="miclabel">Pulsa y habla</p>
  <p class="muted center">Por ejemplo: «treinta cajas de Hass de la finca de arriba»${S.demoVoice ? '<br>Voz de demostración activada' : ''}</p>
  <div class="or">o escríbelo</div>
  <label for="txt" class="first muted">Qué has cogido</label>
  <textarea id="txt" maxlength="160" placeholder="12 cajas de chirimoya de la huerta del río"></textarea>
  <div class="btns"><button class="btn" type="button" id="txtBtn">Apuntar</button><button class="btn alt" type="button" id="pickBtn">Elegir con fotos</button></div>
  <h2 class="h2">Apuntado hoy</h2>
  ${S.log.length ? S.log.slice(0, 20).map(l => { const p = prod(l.p); return `<div class="row"><span class="ico">${ICONS[p.k]}</span><span class="grow">${name(p)}<br><span class="muted">${esc(finca(l.finca).n)} · ${esc(l.h)}</span></span><span class="num">+${num(l.kg)} kg</span></div>`; }).join('') : '<p class="muted">Todavía nada. Lo que apuntes aparece aquí y en el almacén.</p>'}`;
}
function vPedidos(){
  const groups = [['Nuevos', o => o.st === 'nuevo'], ['En marcha', o => o.st === 'aceptado' || o.st === 'entregado'], ['Terminados', o => o.st === 'cobrado' || o.st === 'rechazado']];
  const lbl = {nuevo:'Nuevo', aceptado:'Aceptado', entregado:'Entregado, sin cobrar', cobrado:'Cobrado', rechazado:'No aceptado'};
  const act = {nuevo:[['aceptar','Aceptar','btn'],['rechazar','No puedo','btn alt']], aceptado:[['entregar','Ya está entregado','btn']], entregado:[['cobrar','Ya está cobrado','btn y']], cobrado:[], rechazado:[]};
  if (!S.orders.length) return `<h1 class="title">Pedidos</h1><p class="sub">Aún no hay pedidos. Cuando un cliente te pida, apúntalo aquí o usa la vista previa del cliente en Vender.</p><button class="btn wide" type="button" id="newOrder">Apuntar un pedido</button>`;
  return `<h1 class="title">Pedidos</h1><button class="btn alt wide small" type="button" id="newOrder">Apuntar un pedido que te han hecho</button>` + groups.map(([g, f]) => {
    const os = S.orders.filter(f); if (!os.length) return '';
    return `<h2 class="h2">${g}</h2>` + os.map(o => { const c = cli(o.c), t = tot(o); const wa = o.st === 'aceptado' && c.tel ? `<a class="btn alt" href="${esc(waLink(`Hola, soy ${S.farmer.n || 'tu agricultor'}. Te confirmo el pedido: ${o.items.map(i => num(i.kg) + ' kg de ' + name(prod(i.p))).join(', ')}. Total ${eur(t.total)}.`, c.tel))}" target="_blank" rel="noopener noreferrer">Avisar por WhatsApp</a>` : '';
      return `<div class="card${o.st === 'nuevo' ? ' new' : ''}">
      <div class="head"><h3 class="h3">${esc(c.n)}</h3><span class="pill ${o.st}">${lbl[o.st]}</span></div>
      <p class="muted meta">${c.t === 'neg' ? 'Negocio' : 'Particular'}${c.z ? ' · ' + esc(c.z) : ''} · ${esc(o.d)}</p>
      ${o.items.map(i => { const p = prod(i.p); return `<div class="row tight"><span class="ico sm">${ICONS[p.k]}</span><span class="grow">${num(i.kg)} kg ${name(p)}<br><span class="muted">${eur(i.pr)}/kg</span></span><span class="num">${eur(i.kg * i.pr)}</span></div>`; }).join('')}
      ${t.comp ? `<div class="row tight"><span class="grow muted">Compensación agraria 12 %</span><span class="num">${eur(t.comp)}</span></div>` : ''}
      <div class="row tight"><span class="grow"><b>Total</b><br><span class="muted">${ENTREGAS[o.e] || ''}</span></span><span class="num big2">${eur(t.total)}</span></div>
      <div class="btns">${act[o.st].map(([a, l, k]) => `<button class="${k}" type="button" data-act="${a}" data-id="${o.id}">${l}</button>`).join('')}${wa}${o.st !== 'rechazado' ? `<button class="btn alt" type="button" data-act="papeles" data-id="${o.id}">Papeles</button>` : ''}</div></div>`; }).join('');
  }).join('');
}
function vVender(){
  const av = P.filter(p => S.stock[p.id] > 0);
  if (!av.length) return `<h1 class="title">Vender esta semana</h1><p class="sub">No tienes nada en el almacén. Apunta primero tu cosecha.</p><button class="btn wide" type="button" data-go="cosecha">Apuntar cosecha</button>`;
  return `<h1 class="title">Vender esta semana</h1><p class="sub">Elige qué ofreces y a qué precio. Se lo mandas a tus clientes por WhatsApp.</p>
  ${av.map(p => { const on = !!S.offer[p.id], pp = price(p, 'part'), pn = price(p, 'neg'); return `<div class="card">
    <div class="cardhead"><span class="ico lg">${ICONS[p.k]}</span><div class="grow"><h3 class="h3">${name(p)}</h3><span class="muted">Tienes ${num(S.stock[p.id])} kg · caja de ${p.caja} kg</span></div>
    <label class="switch" for="of-${p.id}"><input type="checkbox" id="of-${p.id}" data-offer="${p.id}"${on ? ' checked' : ''}>Ofrecer</label></div>
    ${on ? `<div class="price"><div><label for="pp-${p.id}">Particular, €/kg</label><input type="number" step="0.1" min="0" max="999" inputmode="decimal" id="pp-${p.id}" data-price="${p.id}" data-t="part" value="${pp}"></div><div><label for="pn-${p.id}">Negocio, €/kg</label><input type="number" step="0.1" min="0" max="999" inputmode="decimal" id="pn-${p.id}" data-price="${p.id}" data-t="neg" value="${pn}"></div></div>
    ${Math.min(pp, pn) < p.coste ? `<div class="warn">Por debajo de lo que te cuesta producirlo (${eur(p.coste)}/kg). La ley de la cadena no permite que un comprador te pague menos que tu coste.</div>` : ''}` : ''}</div>`; }).join('')}
  <h2 class="h2">Cómo lo entregas</h2>
  ${ENTREGAS.map((e, i) => `<label class="switch" for="en-${i}"><input type="checkbox" id="en-${i}" data-ent="${i}"${S.ent[i] ? ' checked' : ''}>${e}</label>`).join('')}
  <label for="cierre">Pedidos hasta</label><select id="cierre"><option>el miércoles a las 20:00</option><option>el martes a las 20:00</option><option>el viernes a las 14:00</option></select>
  <div class="stackbtns"><button class="btn y wide" type="button" id="sendBtn">Mandar por WhatsApp</button><button class="btn alt wide" type="button" data-go="cliente">Ver lo que verá tu cliente</button></div>`;
}
function vCliente(){
  const av = P.filter(p => S.offer[p.id] && S.stock[p.id] > 0);
  const quien = S.clients.length ? `<label for="quien">Quién pide</label><select id="quien">${S.clients.map(c => `<option value="${esc(c.id)}">${esc(c.n)} (${c.t === 'neg' ? 'negocio' : 'particular'})</option>`).join('')}</select>` : '<p class="warn">Añade antes algún cliente en Más.</p>';
  return `<button class="btn alt small" type="button" data-go="vender">Volver a tu app</button>
  <p class="preview mt">Vista previa: así lo verá tu cliente cuando la app tenga cuentas. Ahora el pedido se guarda en este móvil.</p>
  <div class="story">${ICONS.aguacate}<div><h1>${esc(S.farmer.n || 'Tu finca')}${S.farmer.pueblo ? ', de ' + esc(S.farmer.pueblo) : ''}</h1><p class="muted">Fruta subtropical de la Axarquía cogida en su punto, del árbol a tu casa o a tu negocio.</p></div></div>
  ${quien}
  <h2 class="h2">Esta semana</h2>
  ${av.map(p => `<div class="row"><span class="ico">${ICONS[p.k]}</span><span class="grow">${name(p)}<br><span class="muted" data-pr="${p.id}"></span></span>
    <span class="qty sm"><button type="button" data-q="${p.id}" data-d="-1" aria-label="Una caja menos de ${name(p)}">−</button><output id="q-${p.id}">0</output><button type="button" data-q="${p.id}" data-d="1" aria-label="Una caja más de ${name(p)}">+</button></span></div>`).join('') || '<p class="muted">No hay oferta esta semana.</p>'}
  <label for="ent">Entrega</label><select id="ent">${ENTREGAS.map((e, i) => S.ent[i] ? `<option value="${i}">${e}</option>` : '').join('')}</select>
  <div class="row"><span class="grow"><b>Total</b><br><span class="muted" id="totNote"></span></span><span class="num big2" id="totBuyer">0,00 €</span></div>
  <button class="btn y wide" type="button" id="orderBtn"${S.clients.length ? '' : ' disabled'}>Hacer pedido</button>`;
}
function vMas(){
  const vend = S.orders.filter(o => ['aceptado','entregado','cobrado'].includes(o.st));
  const kgApp = vend.reduce((a, o) => a + tot(o).kg, 0);
  const per = {}; P.forEach(p => { const h = S.hist[p.id] || {}; per[p.id] = {kg:h.kg || 0, eur:h.eur || 0}; });
  vend.forEach(o => o.items.forEach(i => { per[i.p].kg += i.kg; per[i.p].eur += i.kg * i.pr; }));
  const rows = P.filter(p => per[p.id].eur > 0).sort((a, b) => per[b.id].eur - per[a.id].eur);
  const max = Math.max(1, ...rows.map(p => per[p.id].eur)), total = rows.reduce((a, p) => a + per[p.id].eur, 0);
  return `<h1 class="title">Cuentas de la campaña</h1><p class="sub">${rows.length ? 'Lo vendido por fruta: ' + eur(total) + '.' : 'Aún no hay ventas.'}</p>
  ${rows.map(p => `<div class="barrow"><div class="line"><span>${name(p)}</span><b>${eur(per[p.id].eur)}</b></div><div class="bar" data-w="${Math.max(4, Math.round(per[p.id].eur / max * 100))}"></div><span class="muted">${num(per[p.id].kg)} kg</span></div>`).join('')}
  <div class="card"><h3 class="h3">Lo que pagas a Jarquía</h3><p>2 céntimos por kilo vendido con la app: ${num(kgApp)} kg × 0,02 € = <b>${eur(kgApp * 0.02)}</b>. Apuntar la cosecha y llevar clientes es gratis.</p></div>
  <h2 class="h2">Clientes</h2>
  ${S.clients.map(c => { const os = S.orders.filter(o => o.c === c.id && o.st !== 'rechazado'); const v = os.reduce((a, o) => a + tot(o).total, 0) + (S.prev[c.id] || 0); const d = os.filter(o => o.st === 'entregado').reduce((a, o) => a + tot(o).total, 0);
    return `<div class="row"><span class="grow">${esc(c.n)}<br><span class="muted">${c.t === 'neg' ? 'Negocio' : 'Particular'}${c.z ? ' · ' + esc(c.z) : ''}${d ? ' · te debe ' + eur(d) : ''}</span></span><span class="num">${eur(v)}</span><button class="btn alt small" type="button" data-delcli="${esc(c.id)}" aria-label="Borrar ${esc(c.n)}">Borrar</button></div>`; }).join('') || '<p class="muted">Todavía no tienes clientes.</p>'}
  <button class="btn wide" type="button" id="addCli">Añadir cliente</button>
  <h2 class="h2">Tu finca</h2>
  <label for="fn">Tu nombre</label><input type="text" id="fn" maxlength="40" autocomplete="given-name" value="${esc(S.farmer.n)}">
  <label for="fp">Pueblo</label><input type="text" id="fp" maxlength="40" value="${esc(S.farmer.pueblo)}">
  ${S.fincas.map((f, i) => `<label for="fi-${i}">Finca ${i + 1}</label><input type="text" id="fi-${i}" data-finca-n="${i}" maxlength="40" value="${esc(f.n)}">`).join('')}
  <h2 class="h2">Voz</h2>
  <label class="switch" for="demoVoice"><input type="checkbox" id="demoVoice"${S.demoVoice ? ' checked' : ''}>Voz de demostración (para presentaciones: el micrófono no se usa)</label>
  <p class="muted">Con la voz normal, el dictado lo hace el propio teléfono con el servicio de Google o Apple. Jarquía no guarda el audio.</p>
  <h2 class="h2">Tus datos</h2>
  <p class="muted">Todo lo que apuntas se guarda solo en este móvil. No se envía a ningún servidor.</p>
  <div class="stackbtns"><button class="btn alt" type="button" id="exportBtn">Hacer copia de seguridad</button><button class="btn alt" type="button" id="importBtn">Recuperar una copia</button><input class="filein" type="file" id="importFile" accept="application/json,.json" aria-label="Archivo de copia de Jarquía" tabindex="-1"><button class="btn alt" type="button" id="sampleBtn">Cargar la finca de ejemplo</button><button class="btn danger" type="button" id="wipeBtn">Borrar todos mis datos</button></div>
  <p class="muted">Jarquía ${VERSION} · versión para enseñar. Fuentes Atkinson Hyperlegible y Fredoka con licencia SIL OFL.</p>`;
}

/* ---------- hojas ---------- */
let draft = null, lastFocus = null;
function openSheet(html, label){ lastFocus = document.activeElement; $('panel').innerHTML = html; $('panel').setAttribute('aria-label', label || 'Detalle'); $('sheet').hidden = false; const f = $('panel').querySelector('button,input,select,textarea,a'); if (f) f.focus(); }
function closeSheet(){ if ($('sheet').hidden) return; $('sheet').hidden = true; stopListening(); if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); }
function sheetDraft(){
  const d = draft, p = d.p && prod(d.p), fr = d.fruit || (p && p.k);
  let h = d.heard ? `<div class="heard">Has dicho: «${esc(d.heard)}»</div>` : '';
  if (d.mode === 'dudas' && !d.p) {
    h += `<h2>¿Querías decir…?</h2>${d.opts.map(id => { const q = prod(id); return `<button class="pick" type="button" data-opt="${id}">${ICONS[q.k]}${name(q)}</button>`; }).join('')}<button class="pick" type="button" data-opt="none">Ninguna, elegir con fotos</button>`;
  } else {
    if (!p) {
      const vs = fr ? P.filter(x => x.k === fr) : [];
      h += `<h2>${d.mode === 'none' && d.heard ? 'No lo he entendido bien. ¿Qué has cogido?' : '¿Qué has cogido?'}</h2><div class="fruits">${FRUTAS.map(k => { const x = P.find(q => q.k === k); return `<button type="button" data-fruit="${k}" aria-pressed="${fr === k}">${ICONS[k]}${x.f}</button>`; }).join('')}</div>`;
      if (vs.length > 1) h += `<label>Variedad</label><div class="chips">${vs.map(x => `<button class="chip" type="button" data-var="${x.id}">${x.v}</button>`).join('')}</div>`;
    } else h += `<div class="pick static">${ICONS[p.k]}<span class="grow">${name(p)}</span><button class="chip" type="button" data-change="1">Cambiar</button></div>`;
    h += `<label>Cuánto</label><div class="qty"><button type="button" data-n="-1" aria-label="Menos">−</button><output aria-live="polite">${num(d.n || 0)}</output><button type="button" data-n="1" aria-label="Más">+</button></div>
    <div class="chips center"><button class="chip" type="button" data-unit="cajas" aria-pressed="${d.unit === 'cajas'}">Cajas</button><button class="chip" type="button" data-unit="kg" aria-pressed="${d.unit === 'kg'}">Kilos</button></div>
    ${p && d.unit === 'cajas' ? `<p class="muted center">${num(d.n || 0)} cajas de ${p.caja} kg = ${num((d.n || 0) * p.caja)} kg</p>` : ''}
    <label>Dónde</label><div class="chips">${S.fincas.map(f => `<button class="chip" type="button" data-finca="${f.id}" aria-pressed="${d.finca === f.id}">${esc(f.n)}</button>`).join('')}</div>
    <div class="btns"><button class="btn y" type="button" id="okDraft"${p && d.n > 0 ? '' : ' disabled'}>Sí, apuntar</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`;
  }
  openSheet(h, 'Revisa lo que vas a apuntar');
}
function startDraft(text){ const r = parse(text); draft = {heard:text, mode:r.mode, opts:r.opts, p:r.p, n:r.n || 0, unit:r.unit, finca:r.finca, fruit:null}; sheetDraft(); }

/* ---------- voz ---------- */
let rec = null;
function stopListening(){ if (rec) { try { rec.abort(); } catch (e) {} rec = null; } }
function voiceFail(msg){ openSheet(`<h2>${esc(msg)}</h2><p class="muted">Puedes escribirlo o elegir con fotos.</p><div class="stackbtns"><button class="btn" type="button" data-close="1" data-focus="txt">Escribirlo</button><button class="btn alt" type="button" id="pickBtn">Elegir con fotos</button><button class="btn alt" type="button" id="useDemo">Usar la voz de demostración</button></div>`, 'Voz'); }
function listening(sim){ openSheet(`<h2 class="center">Escuchando…</h2><div class="listen" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p class="muted center">${sim ? 'Voz de demostración' : 'Habla ahora. Cuando acabes, espera un momento.'}</p><button class="btn alt wide" type="button" data-close="1">Cancelar</button>`, 'Escuchando'); }
async function listen(){
  if (S.demoVoice) { const ph = DEMOS[S.demoIdx % DEMOS.length]; S.demoIdx++; save(); listening(true); setTimeout(() => { if (!$('sheet').hidden) startDraft(ph); }, 1400); return; }
  if (!S.micNote) { openSheet(`<h2>Antes de hablar</h2><p>El dictado lo hace tu propio teléfono con el servicio de Google o de Apple, así que tu voz sale del móvil hacia ellos. Jarquía no guarda el audio, solo el texto que apuntes.</p><div class="stackbtns"><button class="btn y" type="button" id="micOk">Vale, dictar</button><button class="btn alt" type="button" data-close="1" data-focus="txt">Prefiero escribir</button></div>`, 'Antes de hablar'); return; }
  const cap = window.Capacitor, native = cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins && cap.Plugins.SpeechRecognition;
  if (native) {
    try {
      const SR = cap.Plugins.SpeechRecognition;
      const av = await SR.available(); if (!av || !av.available) { voiceFail('Este teléfono no tiene dictado'); return; }
      const perm = await SR.requestPermissions(); if (perm && perm.speechRecognition && perm.speechRecognition !== 'granted') { voiceFail('No hay permiso para usar el micrófono'); return; }
      const res = await SR.start({language:'es-ES', maxResults:3, popup:true, partialResults:false});
      const b = bestOf((res && res.matches) || []); if (b) startDraft(b.a); else voiceFail('No he oído nada');
    } catch (e) { voiceFail('No he podido escucharte'); }
    return;
  }
  const W = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!W) { voiceFail('Este navegador no permite dictar aquí'); return; }
  stopListening(); rec = new W(); rec.lang = 'es-ES'; rec.interimResults = false; rec.maxAlternatives = 3; let got = false;
  const mine = rec;
  setTimeout(() => { if (!got && rec === mine) { got = true; stopListening(); voiceFail('No he oído nada'); } }, 12000);
  rec.onresult = e => { if (rec !== mine) return; got = true; const alts = Array.from(e.results[0] || []).map(a => a.transcript); const b = bestOf(alts); rec = null; if (b) startDraft(b.a); else voiceFail('No he oído nada'); };
  rec.onerror = e => { if (rec !== mine || e.error === 'aborted') return; got = true; rec = null; voiceFail({'not-allowed':'No hay permiso para usar el micrófono','service-not-allowed':'No hay permiso para usar el micrófono','no-speech':'No he oído nada','network':'El dictado necesita conexión','audio-capture':'No encuentro el micrófono'}[e.error] || 'No he podido escucharte'); };
  rec.onend = () => { if (!got && !$('sheet').hidden && rec === mine) { rec = null; voiceFail('No he oído nada'); } };
  listening(false);
  try { rec.start(); } catch (e) { rec = null; voiceFail('No he podido escucharte'); }
}

/* ---------- avisos con deshacer ---------- */
let undoFn = null, tt = null;
function toast(msg, undo){ $('toastMsg').textContent = msg; undoFn = undo || null; $('toastUndo').hidden = !undo; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => { $('toast').hidden = true; undoFn = null; }, 6000); }

/* ---------- papeles ---------- */
function papeles(o){
  const c = cli(o.c), t = tot(o), fecha = new Date().toLocaleDateString('es-ES');
  const acum = S.orders.filter(x => x.c === o.c && !['rechazado','nuevo'].includes(x.st)).reduce((a, x) => a + tot(x).total, 0) + (S.prev[o.c] || 0);
  const fn = S.farmer.n || 'Titular', pu = S.farmer.pueblo || '';
  const lineas = o.items.map(i => `  ${name(prod(i.p))}: ${num(i.kg)} kg a ${eur(i.pr)}/kg = ${eur(i.kg * i.pr)}`).join('\n');
  const docs = [];
  if (c.t === 'neg') docs.push(['Recibo de compensación agraria (12 %)', 'Lo emite el comprador y lo firmas tú. Jarquía lo deja relleno.', `RECIBO DE COMPENSACIÓN · RÉGIMEN ESPECIAL DE LA AGRICULTURA, GANADERÍA Y PESCA\n\nN.º ${o.id} · Fecha: ${fecha}\nExpedidor (comprador): ${c.n}${c.z ? ', ' + c.z : ''} · NIF del comprador\nTitular de la explotación: ${fn}${pu ? ', ' + pu : ''} · NIF del titular\nEl titular está acogido al régimen especial de la agricultura, ganadería y pesca.\n\nEntrega:\n${lineas}\n\nImporte de la entrega: ${eur(t.base)}\nCompensación (12 %): ${eur(t.comp)}\nTotal: ${eur(t.total)}\n\nFirma del titular:`]);
  docs.push(['Documento de acompañamiento al transporte', 'Para que la fruta viaje con su origen acreditado.', `DOCUMENTO DE ACOMPAÑAMIENTO AL TRANSPORTE\n\nFecha: ${fecha}\nOrigen: ${S.fincas[0].n}${pu ? ', ' + pu : ''} (Málaga) · registro de la explotación del titular\nTitular: ${fn}\nDestino: ${c.n}${c.z ? ', ' + c.z : ''}\nProducto y cantidad:\n${o.items.map(i => `  ${name(prod(i.p))}: ${num(i.kg)} kg`).join('\n')}\nTransporte: ${ENTREGAS[o.e] || ''}`]);
  if (acum >= 1000) docs.push(['Contrato alimentario', `Con este cliente llevas ${eur(acum)} esta campaña: la ley de la cadena pide contrato por escrito antes de entregar.`, `CONTRATO ALIMENTARIO (modelo para revisar con tu asesor)\n\nVendedor: ${fn}, productor${pu ? ' de ' + pu : ''}\nComprador: ${c.n}\nProducto: fruta subtropical, según pedidos\nPrecio: el de cada pedido, nunca inferior al coste efectivo de producción del vendedor\nForma y plazo de pago: transferencia a 30 días como máximo\nDuración: campaña en curso\nFecha: ${fecha}\n\nFirmas:`]);
  openSheet(`<h2>Papeles del pedido ${o.id}</h2><p class="muted">${esc(c.n)}</p>` + docs.map((d, i) => `<div class="card"><h3 class="h3">${d[0]}</h3><p class="muted">${esc(d[1])}</p><details><summary>Ver el documento</summary><div class="paper" id="doc-${i}">${esc(d[2])}</div><button class="btn alt small" type="button" data-copy="doc-${i}">Copiar texto</button></details></div>`).join('') + `<button class="btn wide" type="button" data-close="1">Cerrar</button><p class="muted">Modelos de ejemplo: revísalos con tu asesor antes de usarlos.</p>`, 'Papeles');
}

/* ---------- formularios ---------- */
function addClientSheet(){
  openSheet(`<h2>Nuevo cliente</h2><label for="cn" class="first">Nombre</label><input type="text" id="cn" maxlength="60" autocomplete="off">
  <label>Tipo</label><div class="chips"><button class="chip" type="button" data-ctype="part" aria-pressed="true">Particular</button><button class="chip" type="button" data-ctype="neg" aria-pressed="false">Negocio</button></div>
  <label for="cz">Pueblo o zona</label><input type="text" id="cz" maxlength="40">
  <label for="ct">Teléfono para WhatsApp (opcional)</label><input type="tel" id="ct" maxlength="16" inputmode="tel" autocomplete="off">
  <p class="muted">Se guarda solo en este móvil. Pídele permiso a tu cliente para guardar su teléfono.</p>
  <div class="btns"><button class="btn" type="button" id="saveCli">Guardar</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Nuevo cliente');
}
function newOrderSheet(){
  if (!S.clients.length) { toast('Añade antes un cliente en Más'); return; }
  const av = P.filter(p => S.stock[p.id] > 0);
  if (!av.length) { toast('No tienes nada en el almacén'); return; }
  openSheet(`<h2>Apuntar un pedido</h2><label for="oc" class="first">Cliente</label><select id="oc">${S.clients.map(c => `<option value="${esc(c.id)}">${esc(c.n)}</option>`).join('')}</select>
  <label for="op">Fruta</label><select id="op">${av.map(p => `<option value="${p.id}">${name(p)} (tienes ${num(S.stock[p.id])} kg)</option>`).join('')}</select>
  <label for="ok">Kilos</label><input type="number" id="ok" min="1" max="99999" step="1" inputmode="numeric" value="10">
  <div class="btns"><button class="btn" type="button" id="saveOrder">Guardar como nuevo</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Apuntar un pedido');
}
function welcome(){
  openSheet(`<div class="welcome"><img src="icons/icon-192.png" alt="" width="96" height="96"><h2>Bienvenido a Jarquía</h2><p>Apunta tu cosecha, vende a tus propios clientes y ten los papeles hechos.</p></div>
  <label for="wn">Tu nombre</label><input type="text" id="wn" maxlength="40" autocomplete="given-name">
  <label for="wp">Pueblo</label><input type="text" id="wp" maxlength="40">
  <div class="stackbtns"><button class="btn y" type="button" id="startBlank">Empezar con mi finca</button><button class="btn alt" type="button" id="startSample">Ver la finca de ejemplo</button></div>
  <p class="muted">Lo que apuntes se guarda solo en este móvil.</p>`, 'Bienvenida');
}

/* ---------- copia de seguridad ---------- */
async function exportData(){
  const txt = JSON.stringify(S, null, 1), fname = 'jarquia-copia-' + new Date().toISOString().slice(0, 10) + '.json';
  try {
    const file = new File([txt], fname, {type:'application/json'});
    if (navigator.canShare && navigator.canShare({files:[file]})) { await navigator.share({files:[file], title:'Copia de Jarquía'}); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type:'application/json'})); a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Copia descargada. Guárdala en un sitio seguro: tiene los datos de tus clientes.'); }
  catch (e) { toast('No se ha podido hacer la copia'); }
}
function importData(file){
  if (!file || file.size > 2000000) { toast('Ese archivo no es una copia de Jarquía'); return; }
  const fr = new FileReader();
  fr.onload = () => { try { const d = JSON.parse(fr.result); if (!valid(d)) throw new Error('no'); d.clients = d.clients.slice(0, 2000).map(c => ({id:clean(c.id, 40), n:clean(c.n, 60), t:c.t === 'neg' ? 'neg' : 'part', z:clean(c.z, 40), tel:clean(c.tel, 16)})); d.farmer = {n:clean(d.farmer.n, 40), pueblo:clean(d.farmer.pueblo, 40)}; d.fincas = d.fincas.slice(0, 10).map((f, i) => ({id:clean(f.id, 20) || 'f' + (i + 1), n:clean(f.n, 40), al:Array.isArray(f.al) ? f.al.map(a => norm(clean(a, 20))) : []})); Object.keys(d.stock).forEach(k => { if (!prod(k)) delete d.stock[k]; else d.stock[k] = Math.max(0, Number(d.stock[k]) || 0); }); d.orders = d.orders.filter(o => Array.isArray(o.items)).map(o => ({...o, items:o.items.filter(i => prod(i.p)).map(i => ({p:i.p, kg:Math.max(0, Number(i.kg) || 0), pr:Math.max(0, Number(i.pr) || 0)}))})); S = {...blank(), ...d}; save(); render(); toast('Copia recuperada'); } catch (e) { toast('Ese archivo no es una copia de Jarquía'); } };
  fr.readAsText(file);
}

/* ---------- comprador (vista previa) ---------- */
function buyerTotal(){
  const sel = $('quien'); if (!sel) return;
  const c = cli(sel.value), t = c.t === 'neg' ? 'neg' : 'part'; let base = 0;
  P.forEach(p => { const pr = view.querySelector(`[data-pr="${p.id}"]`); if (pr) pr.textContent = `${eur(price(p, t))}/kg · caja de ${p.caja} kg`; const q = $('q-' + p.id); if (q) base += Number(q.textContent) * p.caja * price(p, t); });
  const comp = t === 'neg' ? Math.round(base * 12) / 100 : 0;
  $('totBuyer').textContent = eur(base + comp); $('totNote').textContent = comp ? `Incluye ${eur(comp)} de compensación agraria (12 %)` : 'Sin IVA: venta directa del agricultor';
}

/* ---------- eventos ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const ds = b.dataset;
  if (ds.go) { location.hash = ds.go; return; }
  if (ds.close) { closeSheet(); if (ds.focus && $(ds.focus)) $(ds.focus).focus(); return; }
  switch (b.id) {
    case 'micBtn': listen(); return;
    case 'micOk': S.micNote = true; save(); listen(); return;
    case 'useDemo': S.demoVoice = true; save(); render(); listen(); return;
    case 'txtBtn': { const v = clean($('txt').value, 160); if (!v) { $('txt').focus(); return; } startDraft(v); return; }
    case 'pickBtn': draft = {heard:'', mode:'pick', opts:[], p:null, n:1, unit:'cajas', finca:S.fincas[0].id, fruit:null}; sheetDraft(); return;
    case 'okDraft': { const p = prod(draft.p), kg = draft.unit === 'cajas' ? draft.n * p.caja : draft.n; const entry = {id:Date.now(), p:p.id, kg, finca:draft.finca, h:new Date().toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'})};
      S.stock[p.id] += kg; S.log.unshift(entry); S.log = S.log.slice(0, 200); save(); closeSheet(); if (route() === 'cosecha') { render(); } const t = $('txt'); if (t) t.value = '';
      toast(`Apuntado: ${num(kg)} kg de ${name(p)}`, () => { S.stock[p.id] = Math.max(0, S.stock[p.id] - kg); S.log = S.log.filter(l => l.id !== entry.id); save(); render(); }); return; }
    case 'toastUndo': if (undoFn) undoFn(); undoFn = null; $('toast').hidden = true; return;
    case 'sendBtn': { const av = P.filter(p => S.offer[p.id] && S.stock[p.id] > 0); if (!av.length) { toast('Elige al menos una fruta para ofrecer'); return; }
      const msg = `Buenas, soy ${S.farmer.n || 'tu agricultor'}${S.farmer.pueblo ? ', de ' + S.farmer.pueblo : ''}. Esta semana tengo:\n${av.map(p => `· ${name(p)}: ${eur(price(p, 'part'))}/kg particular, ${eur(price(p, 'neg'))}/kg negocio (caja de ${p.caja} kg)`).join('\n')}\n\nDime qué quieres y cuántas cajas. Pedidos hasta ${$('cierre').value}.\nEntrega: ${ENTREGAS.filter((x, i) => S.ent[i]).join(', ').toLowerCase()}.`;
      openSheet(`<h2>Mensaje para tus clientes</h2><div class="paper" id="msg">${esc(msg)}</div><div class="stackbtns"><a class="btn y" href="${esc(waLink(msg))}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a><button class="btn alt" type="button" data-copy="msg">Copiar mensaje</button></div><p class="muted">WhatsApp se abre con el mensaje escrito y eliges a quién mandarlo. En la versión con cuentas llevará un enlace para pedir con un toque.</p><button class="btn alt wide" type="button" data-close="1">Cerrar</button>`, 'Mensaje para tus clientes'); return; }
    case 'orderBtn': { const c = cli($('quien').value); const items = P.filter(p => $('q-' + p.id) && Number($('q-' + p.id).textContent) > 0).map(p => ({p:p.id, kg:Number($('q-' + p.id).textContent) * p.caja, pr:price(p, c.t === 'neg' ? 'neg' : 'part')}));
      if (!items.length) { toast('Añade al menos una caja'); return; }
      S.orders.unshift({id:S.nextId++, c:c.id, items, st:'nuevo', e:Number($('ent').value || 0), d:today()}); save(); toast('Pedido recibido'); location.hash = 'pedidos'; return; }
    case 'newOrder': newOrderSheet(); return;
    case 'saveOrder': { const p = $('op').value, kg = Math.max(1, Math.min(99999, Math.round(Number($('ok').value) || 0))), c = cli($('oc').value); if (!prod(p)) return;
      S.orders.unshift({id:S.nextId++, c:c.id, items:[{p, kg, pr:price(prod(p), c.t === 'neg' ? 'neg' : 'part')}], st:'nuevo', e:0, d:today()}); save(); closeSheet(); render(); toast('Pedido apuntado'); return; }
    case 'addCli': addClientSheet(); return;
    case 'saveCli': { const n = clean($('cn').value, 60); if (!n) { $('cn').focus(); return; } const t = $('panel').querySelector('[data-ctype][aria-pressed=true]').dataset.ctype;
      S.clients.push({id:'c' + Date.now(), n, t, z:clean($('cz').value, 40), tel:clean($('ct').value, 16).replace(/[^\d+ ]/g, '')}); save(); closeSheet(); render(); toast('Cliente guardado'); return; }
    case 'exportBtn': exportData(); return;
    case 'importBtn': $('importFile').click(); return;
    case 'sampleBtn': openSheet(`<h2>¿Cargar la finca de ejemplo?</h2><p>Se sustituyen tus datos de este móvil por los de ejemplo. Haz antes una copia si quieres conservarlos.</p><div class="btns"><button class="btn" type="button" id="sampleYes">Sí, cargar</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Cargar ejemplo'); return;
    case 'sampleYes': S = sample(); save(); closeSheet(); location.hash = 'inicio'; render(); toast('Finca de ejemplo cargada'); return;
    case 'wipeBtn': openSheet(`<h2>¿Borrar todos tus datos?</h2><p>Se borra de este móvil todo lo apuntado: cosecha, clientes y pedidos. No se puede deshacer.</p><div class="btns"><button class="btn danger" type="button" id="wipeYes">Sí, borrar todo</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Borrar datos'); return;
    case 'wipeYes': try { localStorage.removeItem(KEY); } catch (err) {} S = blank(); closeSheet(); location.hash = 'inicio'; render(); welcome(); return;
    case 'startBlank': S = blank(clean($('wn').value, 40), clean($('wp').value, 40)); save(); closeSheet(); render(); return;
    case 'startSample': S = sample(); save(); closeSheet(); render(); return;
  }
  if (ds.opt) { if (ds.opt === 'none') { draft.mode = 'none'; draft.opts = []; } else { draft.p = ds.opt; draft.mode = 'ok'; } sheetDraft(); return; }
  if (ds.fruit) { draft.fruit = ds.fruit; const vs = P.filter(x => x.k === draft.fruit); draft.p = vs.length === 1 ? vs[0].id : null; sheetDraft(); return; }
  if (ds.var) { draft.p = ds.var; sheetDraft(); return; }
  if (ds.change) { draft.p = null; draft.fruit = null; draft.mode = 'pick'; sheetDraft(); return; }
  if (ds.n) { draft.n = Math.max(0, Math.min(99999, (draft.n || 0) + Number(ds.n) * (draft.unit === 'kg' ? 5 : 1))); sheetDraft(); return; }
  if (ds.unit) { draft.unit = ds.unit; sheetDraft(); return; }
  if (ds.finca) { draft.finca = ds.finca; sheetDraft(); return; }
  if (ds.ctype) { $('panel').querySelectorAll('[data-ctype]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); return; }
  if (ds.delcli) { const c = cli(ds.delcli), idx = S.clients.findIndex(x => x.id === ds.delcli); if (idx < 0) return; const removed = S.clients.splice(idx, 1)[0]; save(); render(); toast(`Borrado: ${c.n}`, () => { S.clients.splice(idx, 0, removed); save(); render(); }); return; }
  if (ds.act) {
    const o = S.orders.find(x => x.id === Number(ds.id)); if (!o) return; const a = ds.act, prev = o.st;
    if (a === 'papeles') { papeles(o); return; }
    if (a === 'aceptar') { const falta = o.items.find(i => (S.stock[i.p] || 0) < i.kg); if (falta) { toast(`No tienes bastante ${name(prod(falta.p))}`); return; }
      o.items.forEach(i => { S.stock[i.p] -= i.kg; }); o.st = 'aceptado'; save(); render(); toast('Pedido aceptado', () => { o.items.forEach(i => { S.stock[i.p] += i.kg; }); o.st = prev; save(); render(); }); return; }
    const next = {rechazar:'rechazado', entregar:'entregado', cobrar:'cobrado'}[a]; if (!next) return; o.st = next; save(); render();
    toast({rechazado:'Pedido no aceptado', entregado:'Marcado como entregado', cobrado:'Cobrado'}[next], () => { o.st = prev; save(); render(); }); return;
  }
  if (ds.copy) { const txt = $(ds.copy).textContent; try { navigator.clipboard.writeText(txt).then(() => toast('Copiado'), () => toast('No se ha podido copiar')); } catch (err) { toast('No se ha podido copiar'); } return; }
  if (ds.q) { const o = $('q-' + ds.q); const v = Math.max(0, Math.min(999, Number(o.textContent) + Number(ds.d))); o.value = String(v); o.textContent = String(v); buyerTotal(); return; }
});
document.addEventListener('change', e => {
  const t = e.target, ds = t.dataset;
  if (ds.offer) { S.offer[ds.offer] = t.checked; save(); render(); return; }
  if (ds.price) { const v = Math.max(0, Math.min(999, parseFloat(t.value) || 0)); S.prices[ds.price] = S.prices[ds.price] || {}; S.prices[ds.price][ds.t] = Math.round(v * 100) / 100; save(); render(); return; }
  if (ds.ent) { S.ent[Number(ds.ent)] = t.checked; save(); return; }
  if (ds.fincaN != null) { const f = S.fincas[Number(ds.fincaN)]; if (f) { f.n = clean(t.value, 40) || f.n; f.al = norm(f.n).split(' ').filter(x => x.length > 3 && !['finca','huerta'].includes(x)); save(); } return; }
  if (t.id === 'fn') { S.farmer.n = clean(t.value, 40); save(); render(); return; }
  if (t.id === 'fp') { S.farmer.pueblo = clean(t.value, 40); save(); render(); return; }
  if (t.id === 'demoVoice') { S.demoVoice = t.checked; save(); return; }
  if (t.id === 'quien') { buyerTotal(); return; }
  if (t.id === 'importFile') { importData(t.files && t.files[0]); t.value = ''; }
});
$('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); });
window.addEventListener('hashchange', () => { closeSheet(); render(); });

/* ---------- arranque ---------- */
const stored = load();
S = stored || blank();
render();
if (!stored) welcome();
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
const isNative = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
if ('serviceWorker' in navigator && !isNative && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
})();
