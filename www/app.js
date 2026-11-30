/* Jarquía · parte 1: app instalable para enseñar en directo.
   Todo se guarda solo en este móvil (localStorage). No hay servidor ni llamadas a terceros.
   Todo texto que viene del usuario pasa por esc() antes de entrar en el HTML. */
'use strict';
(() => {
const VERSION = '2.1.3';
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
const AI = {
inicio:'<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h4.5v-5h3v5H18V9.5"/>',
cosecha:'<path d="M3.5 10h17l-1.7 9.2a1 1 0 0 1-1 .8H6.2a1 1 0 0 1-1-.8z"/><path d="M8.5 10L12 5l3.5 5M9.5 14v3M14.5 14v3"/>',
pedidos:'<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 3.5h6v3H9zM9 12.5l2 2 4-4M9 17.5h6"/>',
vender:'<path d="M4 10v4h3l8 4.5V5.5L7 10z"/><path d="M18 9.5a3.2 3.2 0 0 1 0 5M7 14l1.6 5.5h2.6L10 14"/>',
mas:'<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
plazo:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4.5l3 2M9.5 2.5h5"/>',
chev:'<path d="M9.5 6l6 6-6 6"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
reloj:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
aviso:'<path d="M12 3.5l9 16H3z"/><path d="M12 10v4M12 17v.2"/>',
banco:'<path d="M3.5 9.5L12 4.5l8.5 5M5.5 10v7M10 10v7M14 10v7M18.5 10v7M3.5 19.5h17"/>',
camion:'<path d="M3 6.5h11v9H3zM14 10h4l3 3v2.5h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
nuevo:'<circle cx="12" cy="12" r="4" fill="currentColor"/>',
euro:'<path d="M17 6.8A6.5 6.5 0 1 0 17 17.2"/><path d="M4.5 10.5h9M4.5 13.5h9"/>',
foto:'<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'};
const ai = (k, c) => `<svg${c ? ` class="${c}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AI[k]}</svg>`;
const TABS = [['inicio','Inicio'],['cosecha','Cosecha'],['pedidos','Pedidos'],['vender','Vender']];
const openSec = new Set(); let focusOrd = null;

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
const CIERRES = ['el miércoles a las 20:00','el martes a las 20:00','el viernes a las 14:00'];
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

/* Ajustes por defecto y puesta al día de datos guardados con versiones anteriores */
const DEF_SET = {fs:'n', hc:false, regimen:'reagp', nif:'', dir:'', iban:'', email:'', gestor:'', serie:'A'};
function upgrade(d){
  d.set = {...DEF_SET, ...(d.set || {})};
  if (d.cierre && !CIERRES.includes(d.cierre)) delete d.cierre;
  if (d.farmer && d.farmer.foto && !(typeof d.farmer.foto === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.farmer.foto) && d.farmer.foto.length < 600000)) delete d.farmer.foto;
  d.invNext = d.invNext || {};
  d.orders.forEach(o => {
    o.pay = o.pay || {st:o.st === 'cobrado' ? 'cobrado' : 'pendiente', paid:o.st === 'cobrado' ? [{amt:tot(o, d).total, date:isoDays(-5), m:'Efectivo'}] : [], m:''};
    if (o.st === 'cobrado') o.st = 'entregado';
    if ((o.st === 'entregado') && !o.delivered) o.delivered = isoDays(-5);
    if (!o.reg && o.st !== 'nuevo') o.reg = d.set.regimen;
  });
  d.clients.forEach(c => { c.nif = c.nif || ''; c.dir = c.dir || ''; });
  return d;
}

/* ---------- utilidades ---------- */
const $ = id => document.getElementById(id);
const view = $('view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prod = id => P.find(p => p.id === id);
const cli = id => S.clients.find(c => c.id === id) || {id, n:'Cliente borrado', t:'part', z:'', tel:''};
const finca = id => S.fincas.find(f => f.id === id) || S.fincas[0];
const name = p => p.v ? p.f + ' ' + p.v : p.f;
const eur = n => n.toLocaleString('es-ES', {style:'currency', currency:'EUR', useGrouping:'always'});
const num = n => n.toLocaleString('es-ES', {maximumFractionDigits:1, useGrouping:'always'});
const dec = n => Number(n).toFixed(2).replace('.', ',');
const price = (p, t) => (S.prices[p.id] && S.prices[p.id][t] != null) ? S.prices[p.id][t] : p[t];
/* Importes del pedido. Régimen agrario (reagp): a negocios se suma la compensación del 12 %, a particulares nada.
   Régimen general: IVA del 4 % (fruta fresca) a todos. Se redondea a céntimos. */
const r2 = n => Math.round(n * 100) / 100;
const tot = (o, d) => { const D = d || S; const c = D.clients.find(x => x.id === o.c) || {t:'part'}; const base = r2(o.items.reduce((a, i) => a + i.kg * i.pr, 0));
  const gen = (o.reg || (D.set && D.set.regimen)) === 'general'; const comp = !gen && c.t === 'neg' ? r2(base * 0.12) : 0; const iva = gen ? r2(base * 0.04) : 0;
  return {base, comp, iva, total:r2(base + comp + iva), kg:o.items.reduce((a, i) => a + i.kg, 0)}; };
const isoDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const fmtD = iso => { if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return esc(iso || ''); const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('es-ES', {day:'numeric', month:'short', year:'numeric'}); };
const paidOf = o => r2((o.pay && o.pay.paid || []).reduce((a, p) => a + p.amt, 0));
const pendingOf = o => Math.max(0, r2(tot(o).total - paidOf(o)));
const dueOf = o => { if (!o.delivered) return ''; const d = new Date(o.delivered + 'T12:00:00'); d.setDate(d.getDate() + (cli(o.c).t === 'neg' ? 30 : 0)); return d.toISOString().slice(0, 10); };
const isPaid = o => o.pay && o.pay.st === 'cobrado';
const overdue = o => !isPaid(o) && o.delivered && dueOf(o) < isoDays(0);
const owed = () => S.orders.filter(o => o.st === 'entregado' && !isPaid(o));
const clean = (s, max) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max || 80);
const today = () => new Date().toLocaleDateString('es-ES', {day:'numeric', month:'short'});
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('No se ha podido guardar en este móvil'); } }
function load(){ try { const d = JSON.parse(localStorage.getItem(KEY)); return valid(d) ? upgrade(d) : null; } catch (e) { return null; } }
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
  applyView(); $('readBtn').hidden = !('speechSynthesis' in window);
  S.orders.forEach(o => { if (!o.pay) o.pay = {st:'pendiente', paid:[], m:''}; });
  const r = route(), buyer = r === 'cliente';
  $('tabs').hidden = buyer; $('masLink').hidden = buyer;
  const nuevos = S.orders.filter(o => o.st === 'nuevo').length;
  $('tabs').innerHTML = TABS.map(([id, l]) => `<a href="#${id}"${r === id ? ' aria-current="page"' : ''}><span class="ti">${ai(id)}${id === 'pedidos' && nuevos ? `<span class="badge">${nuevos}</span>` : ''}</span>${l}</a>`).join('');
  $('who').textContent = buyer ? 'Vista previa del cliente' : '';
  const top = $('top'); if (view.contains(top)) view.before(top);
  if (r === 'mas') $('masLink').setAttribute('aria-current', 'page'); else $('masLink').removeAttribute('aria-current');
  view.innerHTML = ({inicio:vInicio, cosecha:vCosecha, pedidos:vPedidos, vender:vVender, mas:vMas, cliente:vCliente}[r] || vInicio)();
  view.querySelectorAll('.bar[data-w], .lvl i[data-w]').forEach(b => { b.style.width = b.dataset.w + '%'; });
  (view.querySelector('.band') || view).prepend(top);
  if (buyer) buyerTotal();
  view.scrollTop = 0;
  if (focusOrd) { const d = $('o-' + focusOrd); focusOrd = null; if (d) { d.scrollIntoView({block:'start'}); d.querySelector('summary').focus({preventScroll:true}); } }
}
/* ---------- pueblo de la finca: sugerencias, corrector y zona; todo en el móvil, sin servicios de fuera ---------- */
const PUEBLOS_AX = ['Alcaucín','Alfarnate','Alfarnatejo','Algarrobo','Almáchar','Árchez','Arenas','Benamargosa','Benamocarra','El Borge','Canillas de Aceituno','Canillas de Albaida','Colmenar','Comares','Cómpeta','Cútar','Frigiliana','Iznate','Macharaviaya','Moclinejo','Nerja','Periana','Riogordo','Rincón de la Victoria','Salares','Sayalonga','Sedella','Torrox','Totalán','Vélez-Málaga','La Viñuela'];
/* Núcleos y pedanías conocidos de la Axarquía, con su municipio. Si falta alguno, la app pregunta. */
const NUCLEOS_AX = {'Torre del Mar':'Vélez-Málaga','Caleta de Vélez':'Vélez-Málaga','Almayate':'Vélez-Málaga','Benajarafe':'Vélez-Málaga','Chilches':'Vélez-Málaga','Lagos':'Vélez-Málaga','Triana':'Vélez-Málaga','Trapiche':'Vélez-Málaga','Cajiz':'Vélez-Málaga','Algarrobo Costa':'Algarrobo','Mezquitilla':'Algarrobo','Maro':'Nerja','Torrox Costa':'Torrox','El Morche':'Torrox','La Cala del Moral':'Rincón de la Victoria','Benagalbón':'Rincón de la Victoria','Torre de Benagalbón':'Rincón de la Victoria','Los Romanes':'La Viñuela','Mondrón':'Periana'};
/* Los 103 municipios de la provincia de Málaga */
const PUEBLOS_MA = ['Alameda','Alcaucín','Alfarnate','Alfarnatejo','Algarrobo','Algatocín','Alhaurín de la Torre','Alhaurín el Grande','Almáchar','Almargen','Almogía','Álora','Alozaina','Alpandeire','Antequera','Árchez','Archidona','Ardales','Arenas','Arriate','Atajate','Benadalid','Benahavís','Benalauría','Benalmádena','Benamargosa','Benamocarra','Benaoján','Benarrabá','El Borge','El Burgo','Campillos','Canillas de Aceituno','Canillas de Albaida','Cañete la Real','Carratraca','Cartajima','Cártama','Casabermeja','Casarabonela','Casares','Coín','Colmenar','Comares','Cómpeta','Cortes de la Frontera','Cuevas Bajas','Cuevas de San Marcos','Cuevas del Becerro','Cútar','Estepona','Faraján','Frigiliana','Fuengirola','Fuente de Piedra','Gaucín','Genalguacil','Guaro','Humilladero','Igualeja','Istán','Iznate','Jimera de Líbar','Jubrique','Júzcar','La Viñuela','Macharaviaya','Málaga','Manilva','Marbella','Mijas','Moclinejo','Mollina','Monda','Montecorto','Montejaque','Nerja','Ojén','Parauta','Periana','Pizarra','Pujerra','Rincón de la Victoria','Riogordo','Ronda','Salares','Sayalonga','Sedella','Serrato','Sierra de Yeguas','Teba','Tolox','Torremolinos','Torrox','Totalán','Valle de Abdalajís','Vélez-Málaga','Villanueva de Algaidas','Villanueva de la Concepción','Villanueva de Tapia','Villanueva del Rosario','Villanueva del Trabuco','Yunquera'];
const ZONAS = {axarquia:'En la Axarquía', malaga:'En otra zona de Málaga', andalucia:'En otra provincia de Andalucía', espana:'Fuera de Andalucía'};
const ZONA_TXT = {axarquia:'la comarca de la Axarquía', malaga:'la provincia de Málaga', andalucia:'Andalucía', espana:'España', ue:'la Unión Europea'};
const ZRANK = {axarquia:0, malaga:1, andalucia:2, espana:3, ue:4};
const npu = s => norm(String(s || ''));
const AXN = new Set([...PUEBLOS_AX, ...Object.keys(NUCLEOS_AX)].map(npu)), MAN = new Set(PUEBLOS_MA.map(npu));
/* Zona que se deduce del nombre: '' sin pueblo, null si no está en las listas (hay que preguntar) */
function zonaDe(p){ const n = npu(p); if (!n) return ''; if (AXN.has(n)) return 'axarquia'; if (MAN.has(n)) return 'malaga'; return null; }
const zonaFinca = () => { const z = zonaDe(S.farmer.pueblo); return z === null ? (Object.prototype.hasOwnProperty.call(ZONAS, S.farmer.zona) ? S.farmer.zona : '') : z; };
/* Nombre bien escrito si lo hay en las listas (para «benamargosa» guarda «Benamargosa») */
function nombreOficial(p){ const n = npu(p); return [...PUEBLOS_MA, ...Object.keys(NUCLEOS_AX)].find(x => npu(x) === n) || p; }
function distancia(a, b){ const m = a.length, n = b.length; let prev = Array.from({length:n + 1}, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; }
const CANDIDATOS = [...PUEBLOS_AX.map(n => ({n, ax:1})), ...Object.keys(NUCLEOS_AX).map(n => ({n, ax:1, de:NUCLEOS_AX[n]})), ...PUEBLOS_MA.filter(n => !PUEBLOS_AX.includes(n)).map(n => ({n, ax:0}))].map(c => ({...c, k:npu(c.n)}));
function sugerencias(q){
  const k = npu(q); if (k.length < 2 || AXN.has(k) || MAN.has(k)) return {lista:[], quiza:null};
  const lista = CANDIDATOS.filter(c => c.k.startsWith(k) || c.k.split(' ').some(w => w.length > 2 && w.startsWith(k))).sort((a, b) => b.ax - a.ax || (a.de ? 1 : 0) - (b.de ? 1 : 0) || a.n.localeCompare(b.n, 'es')).slice(0, 4);
  if (lista.length || k.length < 4) return {lista, quiza:null};
  let best = null, bd = 99; CANDIDATOS.forEach(c => { const d = distancia(k, c.k); if (d < bd || (d === bd && c.ax > (best ? best.ax : 0))) { bd = d; best = c; } });
  return {lista:[], quiza:bd <= (k.length < 7 ? 1 : 2) ? best : null};
}
const sugBtn = (c, id, txt) => `<button class="sug" type="button" data-pick-pueblo="${esc(c.n)}" data-for="${id}">${txt || esc(c.n)}${c.de ? `<small>${esc(c.de)}</small>` : ''}</button>`;
function pintarSugerencias(inp){
  const box = $(inp.id + '-sug'); if (!box) return;
  const {lista, quiza} = sugerencias(inp.value);
  box.innerHTML = lista.length ? lista.map(c => sugBtn(c, inp.id)).join('') : quiza ? `<span class="muted">¿Querías decir…?</span>${sugBtn(quiza, inp.id)}` : '';
}
let zonaElegida = '';
function zonaAsk(id, pueblo, sel){
  return `<fieldset class="zonaask" id="${id}-zonaset"><legend>«${esc(pueblo)}» no está en nuestra lista. ¿Dónde está tu finca?</legend><div class="chips">${Object.entries(ZONAS).map(([k, l]) => `<button class="chip" type="button" data-zona="${k}" data-for="${id}" aria-pressed="${sel === k}">${l}</button>`).join('')}</div><p class="muted">Si es una pedanía o un cortijo de la Axarquía, elige «En la Axarquía». Así te avisamos de las ayudas de tu zona.</p></fieldset>`;
}
function pintarZona(id, pueblo, sel){ const b = $(id + '-zona'); if (b) b.innerHTML = pueblo && zonaDe(pueblo) === null ? zonaAsk(id, pueblo, sel) : ''; }
function puebloField(id, val, sel){
  return `<label for="${id}">Pueblo de la finca</label><input type="text" id="${id}" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" value="${esc(val)}" aria-describedby="${id}-sug" data-pueblo-input="1">
  <div id="${id}-sug" class="sugs" aria-live="polite"></div><div id="${id}-zona">${val && zonaDe(val) === null ? zonaAsk(id, val, sel) : ''}</div>`;
}
function fijarPueblo(id, v){
  v = nombreOficial(clean(v, 40)); const inp = $(id); if (inp) inp.value = v; const box = $(id + '-sug'); if (box) box.innerHTML = '';
  if (id === 'fp') { if (v !== S.farmer.pueblo) { S.farmer.pueblo = v; S.farmer.zona = zonaDe(v) || ''; save(); } pintarZona(id, v, S.farmer.zona); }
  else { zonaElegida = zonaDe(v) || ''; pintarZona(id, v, zonaElegida); }
}

/* ---------- ayudas: la lista llega de ayudas.json (en la fase 2, del servidor) y el cruce con tu perfil se hace aquí, en el móvil ---------- */
let AY = {actualizado:'', ayudas:[]};
const AYV_KEY = 'jarquia-ayudas-vistas';
const NIVELES = {europea:'Europea', nacional:'Nacional', autonomica:'Junta de Andalucía', provincial:'Diputación de Málaga', comarcal:'Comarca', local:'Ayuntamiento'};
const hoyIso = () => new Date().toLocaleDateString('sv-SE');
const isoOk = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
const txt = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
/* Solo enlaces https: un enlace javascript: o data: de una lista manipulada no llega a la pantalla */
function safeUrl(u){ try { const x = new URL(String(u)); return x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } }
function cleanAyudas(d){
  if (!d || typeof d !== 'object' || !Array.isArray(d.ayudas)) return {actualizado:'', ayudas:[]};
  const hoy = hoyIso();
  return {actualizado:isoOk(d.actualizado) || '', ayudas:d.ayudas.slice(0, 60).filter(a => a && typeof a === 'object').map(a => ({
    id:/^[a-z0-9-]{1,60}$/.test(a.id) ? a.id : '', titulo:txt(a.titulo, 120), resumen:txt(a.resumen, 500), quien:txt(a.quien, 300), cuanto:txt(a.cuanto, 200),
    estado:a.estado === 'abierta' ? 'abierta' : 'proxima', desde:isoOk(a.desde), hasta:isoOk(a.hasta), cuandoTxt:txt(a.cuandoTxt, 260), aviso:txt(a.aviso, 260),
    niveles:Array.isArray(a.niveles) ? a.niveles.filter(n => Object.prototype.hasOwnProperty.call(NIVELES, n)).slice(0, 6) : [],
    origen:txt(a.origen, 220), para:a.para === 'organizacion' ? 'organizacion' : 'agricultor',
    zona:['axarquia','malaga','andalucia','espana','ue'].includes(a.zona) ? a.zona : 'ue', url:safeUrl(a.url), fuente:txt(a.fuente, 140),
    contacto:/^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,120}\.[A-Za-z]{2,}$/.test(a.contacto || '') ? a.contacto : ''
  })).filter(a => a.id && a.titulo && !(a.hasta && a.hasta < hoy))};
}
const vistas = () => { try { const v = JSON.parse(localStorage.getItem(AYV_KEY)); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch (e) { return []; } };
function marcarVista(id){ const v = vistas(); if (!v.includes(id)) { v.push(id); try { localStorage.setItem(AYV_KEY, JSON.stringify(v.slice(-200))); } catch (e) {} } }
const enAxarquia = () => zonaFinca() === 'axarquia';
/* Encaja si la zona de la finca está dentro del ámbito de la ayuda; sin zona conocida, solo las de España y la UE */
const enZona = a => { const z = zonaFinca(); return ZRANK[z || 'espana'] <= ZRANK[a.zona]; };
const encaja = a => a.para === 'agricultor' && enZona(a);
const ayudasNuevas = () => { const v = vistas(); return AY.ayudas.filter(a => a.estado === 'abierta' && encaja(a) && !v.includes(a.id)); };
const ayPlazo = a => a.estado === 'abierta' ? (a.hasta ? `Abierta hasta el ${fmtD(a.hasta)}` : 'Abierta') : 'Próximamente';
const ayNiveles = a => a.niveles.map(n => `<span class="pill lvl-${n}">${NIVELES[n]}</span>`).join(' ');
function ayRow(a){
  return `<button class="ayrow" type="button" data-ayuda="${a.id}">${arch('euro', a.estado === 'abierta' ? 'k-ayuda' : 'k-off')}<span class="grow"><span class="oname">${esc(a.titulo)}</span><span class="ostate ${a.estado}">${ayPlazo(a)}</span><span class="pills">${ayNiveles(a)}</span></span>${ai('chev', 'chev')}</button>`;
}
function ayudasBlock(){
  if (!AY.ayudas.length) return '<p class="muted">Ahora mismo no hay ayudas en la lista. Cuando salga alguna que te pueda encajar, te avisamos aquí y en Inicio.</p>';
  const tuyas = AY.ayudas.filter(a => a.para === 'agricultor'), org = AY.ayudas.filter(a => a.para === 'organizacion');
  const ord = l => l.slice().sort((a, b) => (a.estado === 'abierta' ? 0 : 1) - (b.estado === 'abierta' ? 0 : 1));
  return `${tuyas.length ? `<h3 class="h3">Para tu explotación</h3><div class="ays">${ord(tuyas).map(ayRow).join('')}</div>` : ''}
  ${org.length ? `<h3 class="h3">Para cooperativas y consorcios</h3><p class="muted">Ayudas que no pide un agricultor solo, sino su cooperativa, su consorcio o una asociación.</p><div class="ays">${ord(org).map(ayRow).join('')}</div>` : ''}
  <p class="muted">Ayudas europeas, nacionales, de la Junta y de la comarca. ${AY.actualizado ? 'Convocatorias revisadas el ' + fmtD(AY.actualizado) + '.' : ''} Fuentes: Base de Datos Nacional de Subvenciones, BOJA y Comisión Europea. Antes de pedir una ayuda, confírmalo con tu gestor, tu cooperativa o el organismo que la da.</p>`;
}
function ayudaSheet(id){
  const a = AY.ayudas.find(x => x.id === id); if (!a) return;
  marcarVista(a.id);
  const fuera = !enZona(a);
  openSheet(`<h2 tabindex="-1" data-autofocus>${esc(a.titulo)}</h2><p class="pills">${ayNiveles(a)}</p>
  <p class="aystate ${a.estado}"><b>${a.estado === 'abierta' ? (a.desde && a.hasta ? `Abierta: del ${fmtD(a.desde)} al ${fmtD(a.hasta)}` : ayPlazo(a)) : 'Todavía no se puede pedir'}</b>${a.cuandoTxt ? `<br>${esc(a.cuandoTxt)}` : ''}</p>
  <p>${esc(a.resumen)}</p>
  <h3 class="h3">Quién puede pedirla</h3><p>${esc(a.quien)}</p>
  ${a.cuanto ? `<h3 class="h3">Cuánto</h3><p>${esc(a.cuanto)}</p>` : ''}
  ${a.origen ? `<h3 class="h3">De dónde sale el dinero</h3><p>${esc(a.origen)}</p>` : ''}
  ${a.aviso ? `<p class="warn">${esc(a.aviso)}</p>` : ''}
  ${fuera ? `<p class="warn">Es solo para ${ZONA_TXT[a.zona]}. Si tu finca está allí, revisa el pueblo en Más, Tu finca.</p>` : ''}
  <p class="muted">Puede encajarte, pero confírmalo con tu gestor, tu cooperativa o el organismo antes de pedirla. Jarquía te avisa; no tramita la ayuda.</p>
  <div class="stackbtns">${a.url ? `<a class="btn" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Ver la convocatoria oficial</a>` : ''}${a.contacto ? `<a class="btn alt" href="mailto:${esc(a.contacto)}">Escribir a ${esc(a.contacto)}</a>` : ''}<button class="btn alt" type="button" data-close="1">Cerrar</button></div>
  ${a.fuente ? `<p class="muted">Fuente: ${esc(a.fuente)}</p>` : ''}`, a.titulo);
  if (['inicio','mas'].includes(route())) setTimeout(() => { if ($('sheet').hidden) render(); }, 0);
}
function cargarAyudas(){
  fetch('ayudas.json', {cache:'no-cache'}).then(r => r.ok ? r.json() : null).then(d => { AY = cleanAyudas(d); if (['inicio','mas'].includes(route())) render(); }).catch(() => {});
}

/* ---------- piezas de la identidad: banda de sebka, cenefa y hornacina ---------- */
const ARCO = 'M0 56V26C0 11 14 3 26 0C38 3 52 11 52 26V56Z';
const arch = (k, c) => `<svg class="arch${c ? ' ' + c : ''}" viewBox="0 0 52 56" aria-hidden="true"><path class="fondo" d="${ARCO}"/><g transform="translate(14 22)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${AI[k]}</g></svg>`;
const band = (title, sub, extra) => `<section class="band"><h1 class="title">${title}</h1>${sub ? `<p class="bsub">${sub}</p>` : ''}${extra || ''}</section><div class="cenefa" aria-hidden="true"></div>`;
const isOpen = id => openSec.has(id) ? ' open' : '';
const sec = (id, title, hint, body) => `<details class="sec" id="sec-${id}"${isOpen('sec-' + id)}><summary><span class="grow">${title}${hint ? `<small>${hint}</small>` : ''}</span>${ai('chev', 'chev')}</summary><div class="secbody">${body}</div></details>`;
function vInicio(){
  const t = tareas(), first = t[0];
  const mic = `<button class="archmic" type="button" data-go="cosecha"><svg viewBox="0 0 52 56" aria-hidden="true"><path class="fondo" d="${ARCO}"/><g transform="translate(13 19) scale(1.08)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></g></svg><span>Apuntar cosecha</span></button>`;
  const hola = `Hola${S.farmer.n ? ', ' + esc(S.farmer.n) : ''}`;
  let next;
  const nuevas = ayudasNuevas();
  const ayLink = nuevas.length ? (nuevas.length === 1 ? `<button class="morelink" type="button" data-ayuda="${nuevas[0].id}">Hay una ayuda que te puede encajar</button>` : `<button class="morelink" type="button" data-go="mas" data-sec="sec-ayudas">Hay ${nuevas.length} ayudas que te pueden encajar</button>`) : '';
  if (!first && nuevas.length) next = `<h2 class="sr">Lo siguiente que toca</h2><button class="next" type="button" data-ayuda="${nuevas[0].id}">${arch('euro', 'k-ayuda')}<span class="grow"><span class="ntxt">Hay una ayuda que te puede encajar</span><span class="nnum ay">${esc(nuevas[0].titulo)}</span><span class="muted">${ayPlazo(nuevas[0])}</span></span>${ai('chev', 'chev')}</button>${nuevas.length > 1 ? `<button class="morelink" type="button" data-go="mas" data-sec="sec-ayudas">Y ${nuevas.length - 1} más</button>` : ''}`;
  else if (!first) next = `<div class="next ok">${arch('check', 'k-ok')}<span class="grow"><b class="ntxt">Tienes todo al día</b><span class="muted">Sin pedidos por responder ni cobros fuera de plazo</span></span></div>`;
  else next = `<h2 class="sr">Lo siguiente que toca</h2><button class="next" type="button" data-go="pedidos" data-open="${first.id}">${arch(first.ic, 'k-' + first.k)}<span class="grow"><span class="ntxt">${first.txt}</span><span class="nnum">${first.num}</span><span class="muted">${first.sub}</span></span>${ai('chev', 'chev')}</button>
  ${t.length > 1 ? `<button class="morelink" type="button" data-go="pedidos">Y ${t.length - 1} ${t.length === 2 ? 'cosa' : 'cosas'} más</button>` : ''}${ayLink}`;
  const zf = zonaFinca(), lugar = S.farmer.pueblo ? esc(S.farmer.pueblo) + (zf === 'axarquia' ? ', Axarquía' : zf === 'malaga' && npu(S.farmer.pueblo) !== 'malaga' ? ', Málaga' : '') : '';
  return band(hola, lugar, mic) + `<div class="home">${next}</div>`;
}
/* Lo que toca hacer, ordenado por urgencia; en Inicio solo se enseña lo primero */
function tareas(){
  const t = [];
  S.orders.filter(o => o.st === 'entregado' && overdue(o)).forEach(o => t.push({id:o.id, k:'venc', ic:'plazo', txt:`Cobrar a ${esc(cli(o.c).n)}`, sub:`Vencido el ${fmtD(dueOf(o))}`, num:eur(pendingOf(o))}));
  S.orders.filter(o => o.st === 'nuevo').forEach(o => t.push({id:o.id, k:'nuevo', ic:'pedidos', txt:`Responder a ${esc(cli(o.c).n)}`, sub:'Pedido nuevo: acéptalo o di que no puedes', num:num(tot(o).kg) + ' kg'}));
  S.orders.filter(o => o.st === 'entregado' && !isPaid(o) && o.pay.st === 'avisado').forEach(o => t.push({id:o.id, k:'banco', ic:'banco', txt:`Mira en el banco el pago de ${esc(cli(o.c).n)}`, sub:`Dice que ha pagado por ${esc(o.pay.m || 'transferencia')}`, num:eur(pendingOf(o))}));
  S.orders.filter(o => o.st === 'aceptado').forEach(o => t.push({id:o.id, k:'entrega', ic:'camion', txt:`Entregar a ${esc(cli(o.c).n)}`, sub:esc(ENTREGAS[o.e] || 'Entrega'), num:num(tot(o).kg) + ' kg'}));
  return t;
}
function almacen(){
  const top = P.filter(p => S.stock[p.id] > 0).sort((a, b) => S.stock[b.id] - S.stock[a.id]);
  if (!top.length) return '<p class="muted">Vacío. Lo que apuntes aparece aquí.</p>';
  const max = Math.max(...top.map(x => S.stock[x.id]));
  return '<div class="panelbox">' + top.map(p => `<div class="row f-${p.k}"><span class="ico">${ICONS[p.k]}</span><span class="grow">${name(p)}<span class="lvl"><i data-w="${Math.max(6, Math.round(S.stock[p.id] / max * 100))}"></i></span></span><span class="num">${num(S.stock[p.id])} kg</span></div>`).join('') + '</div>';
}
function vCosecha(){
  const disp = Object.values(S.stock).reduce((a, b) => a + b, 0);
  const mic = `<button class="archmic" type="button" id="micBtn" aria-label="Pulsa y habla"><svg viewBox="0 0 52 56" aria-hidden="true"><path class="fondo" d="${ARCO}"/><g transform="translate(13 19) scale(1.08)" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/></g></svg><span>Pulsa y habla</span></button>`;
  return band('Apuntar cosecha', 'Dilo como se lo dirías a un vecino', mic) + `
  <p class="muted center">Por ejemplo: «treinta cajas de Hass de la finca de arriba»</p>
  <div class="or">o escríbelo</div>
  <label for="txt" class="first muted">Qué has cogido</label>
  <textarea id="txt" maxlength="160" placeholder="12 cajas de chirimoya de la huerta del río"></textarea>
  <div class="stackbtns"><button class="btn" type="button" id="txtBtn">Apuntar</button><button class="btn alt" type="button" id="pickBtn">Elegir la fruta con dibujos</button></div>
  <h2 class="h2">En el almacén <span class="count">${num(disp)} kg</span></h2>
  ${almacen()}
  <h2 class="h2">Apuntado hoy</h2>
  ${S.log.length ? '<div class="panelbox">' + S.log.slice(0, 20).map(l => { const p = prod(l.p); return `<div class="row f-${p.k}"><span class="ico sm">${ICONS[p.k]}</span><span class="grow">${name(p)}<br><span class="muted">${esc(finca(l.finca).n)} · ${esc(l.h)}</span></span><span class="num">+${num(l.kg)} kg</span></div>`; }).join('') + '</div>' : '<p class="muted">Todavía nada. Lo que apuntes aparece aquí y en el almacén.</p>'}`;
}
function payLine(o){
  if (o.st === 'nuevo' || o.st === 'rechazado') return '';
  const pend = pendingOf(o), paid = paidOf(o), due = dueOf(o);
  let pill, txt;
  if (isPaid(o)) { const last = o.pay.paid[o.pay.paid.length - 1]; pill = `<span class="pill pagado">${ai('check')}Cobrado</span>`; txt = last ? `${esc(last.m)} · ${fmtD(last.date)}` : ''; }
  else if (overdue(o)) { pill = `<span class="pill vencido">${ai('aviso')}Vencido</span>`; txt = `Debía pagar el ${fmtD(due)} · faltan ${eur(pend)}`; }
  else if (o.pay.st === 'avisado') { pill = `<span class="pill avisado">${ai('banco')}Dice que ha pagado</span>`; txt = `${esc(o.pay.m || 'Transferencia')} · compruébalo en tu banco`; }
  else { pill = `<span class="pill">${ai('reloj')}Sin cobrar</span>`; txt = due ? `Plazo hasta el ${fmtD(due)}` : 'Se cobra al entregar o según acordéis'; }
  return `<div class="paystate">${pill}<span class="muted">${txt}${paid && !isPaid(o) ? ` · cobrado ${eur(paid)}` : ''}</span></div>`;
}
/* Estado de un pedido en palabras, con su color y la cifra que importa */
function ordState(o){
  const t = tot(o);
  if (o.st === 'nuevo') return {k:'nuevo', ic:'pedidos', txt:'Pedido nuevo', amt:num(t.kg) + ' kg'};
  if (o.st === 'rechazado') return {k:'off', ic:'aviso', txt:'No aceptado', amt:eur(t.total)};
  if (isPaid(o)) return {k:'ok', ic:'check', txt:o.st === 'entregado' ? 'Entregado y cobrado' : 'Cobrado, por entregar', amt:eur(t.total)};
  if (overdue(o)) return {k:'venc', ic:'plazo', txt:'Sin cobrar, vencido', amt:eur(pendingOf(o))};
  if (o.pay.st === 'avisado') return {k:'banco', ic:'banco', txt:'Dice que ha pagado', amt:eur(pendingOf(o))};
  if (o.st === 'aceptado') return {k:'entrega', ic:'camion', txt:'Por entregar', amt:eur(t.total)};
  return {k:'pend', ic:'reloj', txt:'Entregado, sin cobrar', amt:eur(pendingOf(o))};
}
function ordRow(o){
  const c = cli(o.c), t = tot(o), pend = pendingOf(o), s = ordState(o);
  const items = o.items.map(i => num(i.kg) + ' kg de ' + name(prod(i.p))).join(', ');
  const btn = (a, l, k) => `<button class="${k}" type="button" data-act="${a}" data-id="${o.id}">${l}</button>`;
  const link = (msg, l) => c.tel ? `<a class="btn alt" href="${esc(waLink(msg, c.tel))}" target="_blank" rel="noopener noreferrer">${l}</a>` : '';
  let acts = '';
  if (o.st === 'nuevo') acts = btn('aceptar', 'Aceptar', 'btn') + btn('rechazar', 'No puedo', 'btn alt');
  if (o.st === 'aceptado') acts = btn('entregar', 'Ya está entregado', 'btn') + link(`Hola, soy ${S.farmer.n || 'tu agricultor'}. Te confirmo el pedido: ${items}. Total ${eur(t.total)}.`, 'Avisar por WhatsApp');
  if ((o.st === 'aceptado' || o.st === 'entregado') && !isPaid(o)) {
    acts += btn('cobrar', o.pay.st === 'avisado' ? 'Comprobado: cobrado' : 'Apuntar cobro', 'btn y');
    if (o.pay.st !== 'avisado') acts += btn('avisado', 'Dice que ha pagado', 'btn alt');
    if (o.st === 'entregado') acts += link(`Hola, soy ${S.farmer.n || 'tu agricultor'}. Te recuerdo el pago del pedido (${items}): ${eur(pend)}${S.set.iban ? '. Puedes hacer transferencia a ' + S.set.iban : ''}. ¡Gracias!`, 'Recordar el pago');
  }
  if (isPaid(o)) acts += btn('descobrar', 'Deshacer el cobro', 'btn alt');
  if (o.st !== 'rechazado') acts += btn('papeles', (o.reg || S.set.regimen) === 'general' ? 'Factura y papeles' : 'Papeles', 'btn alt');
  return `<details class="ord k-${s.k}" id="o-${o.id}"${isOpen('o-' + o.id)}>
  <summary>${arch(s.ic, 'k-' + s.k)}<span class="grow"><span class="oname">${esc(c.n)}</span><span class="ostate">${s.txt}</span></span><span class="oamt">${s.amt}</span>${ai('chev', 'chev')}</summary>
  <div class="obody">
    <p class="muted meta">${c.t === 'neg' ? 'Negocio' : 'Particular'}${c.z ? ' · ' + esc(c.z) : ''} · ${esc(o.d)}${o.inv ? ' · factura ' + esc(o.inv.num) : ''}</p>
    ${o.items.map(i => { const p = prod(i.p); return `<div class="row tight"><span class="ico sm">${ICONS[p.k]}</span><span class="grow">${num(i.kg)} kg ${name(p)}<br><span class="muted">${eur(i.pr)}/kg</span></span><span class="num">${eur(i.kg * i.pr)}</span></div>`; }).join('')}
    ${t.comp ? `<div class="row tight"><span class="grow muted">Compensación agraria 12 %</span><span class="num">${eur(t.comp)}</span></div>` : ''}
    ${t.iva ? `<div class="row tight"><span class="grow muted">IVA 4 %</span><span class="num">${eur(t.iva)}</span></div>` : ''}
    <div class="row tight"><span class="grow"><b>Total</b><br><span class="muted">${ENTREGAS[o.e] || ''}</span></span><span class="num big2">${eur(t.total)}</span></div>
    ${payLine(o)}
    <div class="btns">${acts}</div>
  </div></details>`;
}
function vPedidos(){
  if (!S.orders.length) return band('Pedidos', 'Aún no hay pedidos') + `<p class="sub">Cuando un cliente te pida, apúntalo aquí o usa la vista previa del cliente en Vender.</p><button class="btn wide" type="button" id="newOrder">Apuntar un pedido</button>`;
  const done = o => o.st === 'rechazado' || (o.st === 'entregado' && isPaid(o));
  const rank = o => o.st === 'nuevo' ? 0 : overdue(o) ? 1 : o.pay.st === 'avisado' && !isPaid(o) ? 2 : o.st === 'aceptado' ? 3 : 4;
  const act = S.orders.filter(o => !done(o)).sort((a, b) => rank(a) - rank(b)), fin = S.orders.filter(done);
  return band('Pedidos', act.length ? `${act.length} por hacer` : 'Todo hecho') +
  (act.length ? `<div class="ords">${act.map(ordRow).join('')}</div>` : '<p class="sub">No tienes nada pendiente.</p>') +
  `<button class="btn alt wide" type="button" id="newOrder">Apuntar un pedido</button>` +
  (fin.length ? `<details class="sec" id="sec-fin"${isOpen('sec-fin')}><summary><span class="grow">Terminados<small>${fin.length === 1 ? '1 pedido cerrado' : fin.length + ' pedidos cerrados'}: cobrados o no aceptados</small></span>${ai('chev', 'chev')}</summary><div class="ords">${fin.map(ordRow).join('')}</div></details>` : '');
}
function vVender(){
  const av = P.filter(p => S.stock[p.id] > 0);
  if (!av.length) return band('Vender esta semana', 'No tienes nada en el almacén') + `<p class="sub">Apunta primero tu cosecha.</p><button class="btn wide" type="button" data-go="cosecha">Apuntar cosecha</button>`;
  return band('Vender esta semana', 'Elige qué ofreces y a qué precio') + `
  ${av.map(p => { const on = !!S.offer[p.id], pp = price(p, 'part'), pn = price(p, 'neg'); return `<div class="card">
    <div class="cardhead"><span class="ico lg">${ICONS[p.k]}</span><div class="grow"><h3 class="h3">${name(p)}</h3><span class="muted">Tienes ${num(S.stock[p.id])} kg · caja de ${p.caja} kg</span></div></div>
    <label class="switch offer" for="of-${p.id}"><input type="checkbox" id="of-${p.id}" data-offer="${p.id}"${on ? ' checked' : ''}>Ofrecer esta semana</label>
    ${on ? `<div class="price"><div><label for="pp-${p.id}">Particular, €/kg</label><input type="text" inputmode="decimal" maxlength="6" autocomplete="off" id="pp-${p.id}" data-price="${p.id}" data-t="part" value="${dec(pp)}"></div><div><label for="pn-${p.id}">Negocio, €/kg</label><input type="text" inputmode="decimal" maxlength="6" autocomplete="off" id="pn-${p.id}" data-price="${p.id}" data-t="neg" value="${dec(pn)}"></div></div>
    ${Math.min(pp, pn) < p.coste ? `<div class="warn">Por debajo de lo que te cuesta producirlo (${eur(p.coste)}/kg). La ley de la cadena no permite que un comprador te pague menos que tu coste.</div>` : ''}` : ''}</div>`; }).join('')}
  <h2 class="h2">Cómo lo entregas</h2>
  ${ENTREGAS.map((e, i) => `<label class="switch" for="en-${i}"><input type="checkbox" id="en-${i}" data-ent="${i}"${S.ent[i] ? ' checked' : ''}>${e}</label>`).join('')}
  <label for="cierre">Pedidos hasta</label><select id="cierre">${CIERRES.map(x => `<option${(S.cierre || 'el miércoles a las 20:00') === x ? ' selected' : ''}>${x}</option>`).join('')}</select>
  <h2 class="h2">Así lo recibirán tus clientes</h2>
  ${P.some(p => S.offer[p.id] && S.stock[p.id] > 0) ? `<div class="wa" aria-label="Vista previa del mensaje de WhatsApp"><div class="bubble">${esc(offerMsg())}<span class="wameta">${new Date().toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'})} ${ai('check')}${ai('check')}</span></div></div>` : '<p class="muted">Activa al menos una fruta para ver el mensaje.</p>'}
  <div class="stackbtns"><button class="btn y wide" type="button" id="sendBtn">Mandar por WhatsApp</button><button class="btn alt wide" type="button" data-go="cliente">Ver lo que verá tu cliente</button></div>`;
}
function offerMsg(){
  const av = P.filter(p => S.offer[p.id] && S.stock[p.id] > 0), cierre = S.cierre || 'el miércoles a las 20:00';
  return `Buenas, soy ${S.farmer.n || 'tu agricultor'}${S.farmer.pueblo ? ', de ' + S.farmer.pueblo : ''}. Esta semana tengo:\n${av.map(p => `· ${name(p)}: ${eur(price(p, 'part'))}/kg particular, ${eur(price(p, 'neg'))}/kg negocio (caja de ${p.caja} kg)`).join('\n')}\n\nDime qué quieres y cuántas cajas. Pedidos hasta ${cierre}.\nEntrega: ${ENTREGAS.filter((x, i) => S.ent[i]).join(', ').toLowerCase()}.`;
}
function vCliente(){
  const av = P.filter(p => S.offer[p.id] && S.stock[p.id] > 0);
  const quien = S.clients.length ? `<label for="quien">Quién pide</label><select id="quien">${S.clients.map(c => `<option value="${esc(c.id)}">${esc(c.n)} (${c.t === 'neg' ? 'negocio' : 'particular'})</option>`).join('')}</select>` : '<p class="warn">Añade antes algún cliente en Más.</p>';
  return `<button class="btn alt small" type="button" data-go="vender">Volver a tu app</button>
  <p class="preview mt">Así ve tu tienda un cliente. El pedido que hagas aquí te llega a Pedidos.</p>
  <section class="shop">
    <div class="cover">${S.farmer.foto ? `<img src="${esc(S.farmer.foto)}" alt="La finca de ${esc(S.farmer.n || 'tu agricultor')}">` : '<img src="fotos/tienda-mango-osteen.jpg" alt="Mangos en el árbol, con bancales al fondo" width="600" height="262">'}</div>
    <div class="who2"><span class="avatar" aria-hidden="true">${esc((S.farmer.n || 'J').trim().charAt(0).toUpperCase())}</span><div><h1 class="h3">${esc(S.farmer.n || 'Tu agricultor')}${S.farmer.pueblo ? ', de ' + esc(S.farmer.pueblo) : ''}</h1><p class="muted">Axarquía · Málaga · ${esc(S.fincas.map(f => f.n).join(' y '))}</p></div></div>
    <p class="pitch">Fruta cogida en su punto, del árbol a tu casa o a tu negocio, sin intermediarios.</p>
  </section>
  ${quien}
  <h2 class="h2">Esta semana</h2>
  ${av.map(p => `<div class="prod f-${p.k}"><span class="fruitbg">${ICONS[p.k]}</span><div><h3 class="h3">${name(p)}</h3><span class="fresh">${ai('check')}Cogido esta semana en ${esc(S.farmer.pueblo || 'la Axarquía')}</span></div>
    <div class="buyrow"><p data-pr="${p.id}"></p><span class="qty sm"><button type="button" data-q="${p.id}" data-d="-1" aria-label="Una caja menos de ${name(p)}">−</button><output id="q-${p.id}" aria-live="polite">0</output><button type="button" data-q="${p.id}" data-d="1" aria-label="Una caja más de ${name(p)}">+</button></span></div></div>`).join('') || '<p class="muted">No hay oferta esta semana.</p>'}
  <label for="ent">Entrega</label><select id="ent">${ENTREGAS.map((e, i) => S.ent[i] ? `<option value="${i}">${e}</option>` : '').join('')}</select>
  <div class="checkout"><div class="grow"><span class="muted">Total</span><b class="num" id="totBuyer">0,00 €</b><span class="muted small" id="totNote"></span></div>
  <button class="btn y" type="button" id="orderBtn"${S.clients.length ? '' : ' disabled'}>Hacer pedido</button></div>`;
}
function gestorBlock(){
  const rows = gestorRows(), sm = gestorSum(rows), [a, b, label] = periodRange(gestorPeriod), gen = S.set.regimen === 'general';
  const body = `Hola, te paso las ventas de ${S.farmer.n || 'mi explotación'} de ${label} (${fmtD(a)} a ${fmtD(b)}):\n\nVentas entregadas: ${rows.length}\nBase: ${eur(sm.base)}${sm.iva ? '\nIVA 4 %: ' + eur(sm.iva) : ''}${sm.comp ? '\nCompensación agraria 12 %: ' + eur(sm.comp) : ''}\nTotal: ${eur(sm.total)}\nCobrado: ${eur(sm.cob)}\nPendiente: ${eur(Math.max(0, r2(sm.total - sm.cob)))}\n\nTe adjunto el archivo con el detalle.`;
  const mail = S.set.gestor ? `<a class="btn alt" href="${esc('mailto:' + encodeURIComponent(S.set.gestor) + '?subject=' + encodeURIComponent('Ventas de ' + label + ' · ' + (S.farmer.n || '')) + '&body=' + encodeURIComponent(body))}">Escribir a tu gestor</a>` : '';
  return `<div class="chips">${[['mes','Este mes'],['mesant','Mes pasado'],['tri','Este trimestre'],['triant','Trimestre pasado']].map(([k, l]) => `<button class="chip" type="button" data-period="${k}" aria-pressed="${gestorPeriod === k}">${l}</button>`).join('')}</div>
  <div class="sum"><div><span class="muted">Ventas entregadas</span><b>${rows.length}</b></div><div><span class="muted">Total</span><b>${eur(sm.total)}</b></div><div><span class="muted">Cobrado</span><b>${eur(sm.cob)}</b></div><div><span class="muted">Pendiente</span><b>${eur(Math.max(0, r2(sm.total - sm.cob)))}</b></div></div>
  <p class="muted">Base ${eur(sm.base)}${sm.iva ? ` + IVA 4 % ${eur(sm.iva)}` : ''}${sm.comp ? ` + compensación agraria ${eur(sm.comp)}` : ''}.</p>
  <div class="stackbtns"><button class="btn" type="button" id="csvBtn">Descargar el archivo para tu gestor</button>${mail}</div>
  <p class="muted">${S.set.gestor ? 'El email se abre escrito; adjunta el archivo que acabas de descargar.' : 'Pon el email de tu gestor en Facturación para escribirle desde aquí.'}</p>`;
}
function vMas(){
  const vend = S.orders.filter(o => ['aceptado','entregado','cobrado'].includes(o.st));
  const kgApp = vend.reduce((a, o) => a + tot(o).kg, 0);
  const per = {}; P.forEach(p => { const h = S.hist[p.id] || {}; per[p.id] = {kg:h.kg || 0, eur:h.eur || 0}; });
  vend.forEach(o => o.items.forEach(i => { per[i.p].kg += i.kg; per[i.p].eur += i.kg * i.pr; }));
  const rows = P.filter(p => per[p.id].eur > 0).sort((a, b) => per[b.id].eur - per[a.id].eur);
  const max = Math.max(1, ...rows.map(p => per[p.id].eur)), total = rows.reduce((a, p) => a + per[p.id].eur, 0);
  const cuentas = `${rows.map(p => `<div class="barrow f-${p.k}"><div class="line"><span class="ico xs">${ICONS[p.k]}</span><span class="grow">${name(p)}</span><b>${eur(per[p.id].eur)}</b></div><div class="bar" data-w="${Math.max(4, Math.round(per[p.id].eur / max * 100))}"></div><span class="muted">${num(per[p.id].kg)} kg</span></div>`).join('') || '<p class="muted">Aún no hay ventas.</p>'}
  <div class="card fee"><h3 class="h3">Lo que pagas a Jarquía</h3><p>2 céntimos por kilo vendido con la app: ${num(kgApp)} kg × 0,02 € = <b>${eur(kgApp * 0.02)}</b>. Apuntar la cosecha y llevar clientes es gratis.</p></div>`;
  const clientes = `${S.clients.map(c => { const os = S.orders.filter(o => o.c === c.id && o.st !== 'rechazado'); const v = os.reduce((a, o) => a + tot(o).total, 0) + (S.prev[c.id] || 0); const d = os.filter(o => o.st === 'entregado' && !isPaid(o)).reduce((a, o) => a + pendingOf(o), 0);
    return `<div class="row"><span class="grow">${esc(c.n)}<br><span class="muted">${c.t === 'neg' ? 'Negocio' : 'Particular'}${c.z ? ' · ' + esc(c.z) : ''}${d ? ' · te debe ' + eur(d) : ''}</span></span><span class="num">${eur(v)}</span><button class="btn alt small" type="button" data-editcli="${esc(c.id)}" aria-label="Editar ${esc(c.n)}">Editar</button></div>`; }).join('') || '<p class="muted">Todavía no tienes clientes.</p>'}
  <button class="btn wide" type="button" id="addCli">Añadir cliente</button>`;
  const ver = `<label>Tamaño de la letra</label><div class="chips">${[['n','Normal'],['l','Grande'],['xl','Muy grande']].map(([k, l]) => `<button class="chip" type="button" data-fsz="${k}" aria-pressed="${S.set.fs === k}">${l}</button>`).join('')}</div>
  <label class="switch" for="hc"><input type="checkbox" id="hc"${S.set.hc ? ' checked' : ''}>Más contraste</label>
  <p class="muted">${'speechSynthesis' in window ? 'El botón del altavoz, arriba, lee en voz alta lo que hay en pantalla.' : 'Este teléfono no permite leer en voz alta desde la app; puedes usar el lector de pantalla del propio móvil.'}</p>`;
  const fact = `<p class="muted">El régimen de IVA te lo confirma tu gestor. La mayoría de agricultores autónomos están en el régimen agrario.</p>
  <div class="chips"><button class="chip" type="button" data-reg="reagp" aria-pressed="${S.set.regimen === 'reagp'}">Régimen agrario (compensación 12 %)</button><button class="chip" type="button" data-reg="general" aria-pressed="${S.set.regimen === 'general'}">Régimen general (factura con IVA 4 %)</button></div>
  <label for="setNif">Tu NIF</label><input type="text" id="setNif" maxlength="12" autocomplete="off" autocapitalize="characters" value="${esc(S.set.nif)}">
  <label for="setDir">Tu dirección fiscal</label><input type="text" id="setDir" maxlength="120" value="${esc(S.set.dir)}">
  <label for="setIban">Tu cuenta para transferencias (IBAN)</label><input type="text" id="setIban" maxlength="34" autocomplete="off" autocapitalize="characters" value="${esc(S.set.iban)}">
  <label for="setEmail">Tu email</label><input type="email" id="setEmail" maxlength="80" inputmode="email" value="${esc(S.set.email)}">
  <label for="setGestor">Email de tu gestor</label><input type="email" id="setGestor" maxlength="80" inputmode="email" value="${esc(S.set.gestor)}">
  ${S.set.regimen === 'general' ? `<label for="setSerie">Serie de tus facturas</label><input type="text" id="setSerie" maxlength="6" autocapitalize="characters" value="${esc(S.set.serie)}">` : ''}`;
  const finca = `<div class="fotobox">${S.farmer.foto ? `<img src="${esc(S.farmer.foto)}" alt="Foto de tu finca">` : `<span class="tile">${ai('foto')}</span>`}<div class="grow"><b>Foto de tu finca</b><p class="muted">La verán tus clientes al hacer el pedido. Se guarda solo en este móvil.</p></div></div>
  <div class="btns"><button class="btn alt" type="button" id="fotoBtn">${S.farmer.foto ? 'Cambiar la foto' : 'Hacer o elegir foto'}</button>${S.farmer.foto ? '<button class="btn alt" type="button" id="fotoDel">Quitar la foto</button>' : ''}</div>
  <input class="filein" type="file" id="fotoFile" accept="image/*" capture="environment" aria-label="Foto de tu finca" tabindex="-1">
  <label for="fn">Tu nombre</label><input type="text" id="fn" maxlength="40" autocomplete="given-name" value="${esc(S.farmer.n)}">
  ${puebloField('fp', S.farmer.pueblo, S.farmer.zona)}
  ${S.fincas.map((f, i) => `<label for="fi-${i}">Finca ${i + 1}</label><input type="text" id="fi-${i}" data-finca-n="${i}" maxlength="40" value="${esc(f.n)}">`).join('')}`;
  const voz = `<label class="switch" for="demoVoice"><input type="checkbox" id="demoVoice"${S.demoVoice ? ' checked' : ''}>Modo presentación: el dictado se simula y el micrófono no se usa</label>
  <p class="muted">Con la voz normal, el dictado lo hace el propio teléfono con el servicio de Google o Apple. Jarquía no guarda el audio.</p>`;
  const datos = `<p class="muted">Todo lo que apuntas se guarda solo en este móvil. No se envía a ningún servidor.</p>
  <div class="stackbtns"><button class="btn alt" type="button" id="exportBtn">Hacer copia de seguridad</button><button class="btn alt" type="button" id="importBtn">Recuperar una copia</button><input class="filein" type="file" id="importFile" accept="application/json,.json" aria-label="Archivo de copia de Jarquía" tabindex="-1"><button class="btn alt" type="button" id="sampleBtn">Cargar la finca de ejemplo</button><button class="btn danger" type="button" id="wipeBtn">Borrar todos mis datos</button></div>`;
  const deben = owed().reduce((a, o) => a + pendingOf(o), 0);
  return band('Más', 'Ayudas, cuentas, clientes, papeles y ajustes') + `<div class="secs">
  ${sec('ayudas', 'Ayudas y subvenciones', AY.ayudas.length ? `${AY.ayudas.filter(a => a.estado === 'abierta').length} abiertas ahora, también europeas` : 'Europeas, nacionales, de la Junta y de la comarca', ayudasBlock())}
  ${sec('cuentas', 'Cuentas de la campaña', rows.length ? 'Vendido ' + eur(total) : 'Aún no hay ventas', cuentas)}
  ${sec('clientes', 'Clientes', `${S.clients.length} cliente${S.clients.length === 1 ? '' : 's'}${deben ? ' · te deben ' + eur(deben) : ''}`, clientes)}
  ${sec('gestor', 'Para tu gestor', 'El archivo de ventas del mes o del trimestre', gestorBlock())}
  ${sec('ver', 'Ver mejor', 'Letra más grande y más contraste', ver)}
  ${sec('fact', 'Facturación', S.set.regimen === 'general' ? 'Régimen general, IVA 4 %' : 'Régimen agrario, compensación 12 %', fact)}
  ${sec('finca', 'Tu finca', 'Foto, nombre y fincas', finca)}
  ${sec('voz', 'Voz', S.demoVoice ? 'Modo presentación activado' : 'Dictado del teléfono', voz)}
  ${sec('datos', 'Tus datos', 'Copia de seguridad y finca de ejemplo', datos)}</div>
  ${window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? '<button class="btn alt wide" type="button" id="exitBtn">Salir de la app</button>' : ''}
  <p class="muted center">Jarquía ${VERSION}</p>`;
}

/* ---------- hojas ---------- */
let draft = null, lastFocus = null;
function openSheet(html, label){ lastFocus = document.activeElement; $('panel').innerHTML = html; $('panel').setAttribute('aria-label', label || 'Detalle'); $('sheet').hidden = false; const f = $('panel').querySelector('[data-autofocus]') || $('panel').querySelector('button,input,select,textarea,a'); if (f) f.focus(); }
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
function listening(sim){ openSheet(`<h2 class="center">Escuchando…</h2><div class="listen" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p class="muted center">Habla ahora. Cuando acabes, espera un momento.</p><button class="btn alt wide" type="button" data-close="1">Cancelar</button>`, 'Escuchando'); }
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
function toast(msg, undo){ const ok = /^(Apuntado|Guardado|Pedido recibido|Cobrado|Foto guardada|Copiado)/.test(msg); $('toastIco').hidden = !ok; if (ok) { const ic = $('toastIco'); ic.classList.remove('draw'); void ic.offsetWidth; ic.classList.add('draw'); } $('toastMsg').textContent = msg; undoFn = undo || null; $('toastUndo').hidden = !undo; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => { $('toast').hidden = true; undoFn = null; }, 6000); }

/* ---------- papeles y facturas ---------- */
const PAGOS = ['Transferencia', 'Efectivo', 'Bizum', 'Tarjeta'];
function invoiceMissing(c){ const m = []; if (!S.farmer.n) m.push('tu nombre'); if (!S.set.nif) m.push('tu NIF'); if (!S.set.dir) m.push('tu dirección fiscal'); if (!c.nif) m.push('el NIF del cliente'); if (!c.dir) m.push('la dirección del cliente'); return m; }
function emitInvoice(o){
  const c = cli(o.c), miss = invoiceMissing(c);
  if (miss.length) { toast('Falta ' + miss.join(', ')); return; }
  const y = new Date().getFullYear(), n = (S.invNext[y] || 1);
  o.inv = {num:`${S.set.serie || 'A'}-${y}-${String(n).padStart(4, '0')}`, date:isoDays(0)}; S.invNext[y] = n + 1; save(); render(); papeles(o); toast('Factura ' + o.inv.num + ' preparada');
}
function docText(kind, o){
  const c = cli(o.c), t = tot(o), fn = S.farmer.n || 'Titular', pu = S.farmer.pueblo || '', hoy = fmtD(isoDays(0));
  const lineas = o.items.map(i => `  ${name(prod(i.p))}: ${num(i.kg)} kg × ${eur(i.pr)}/kg = ${eur(r2(i.kg * i.pr))}`).join('\n');
  const pago = `Forma de pago: ${o.pay.m || 'transferencia'}${S.set.iban ? '\nIBAN: ' + S.set.iban : ''}${dueOf(o) ? '\nFecha de pago: ' + fmtD(dueOf(o)) : ''}`;
  if (kind === 'factura') return `FACTURA ${o.inv.num}\n(VERSIÓN PARA ENSEÑAR: NO VÁLIDA COMO FACTURA)\n\nFecha de expedición: ${fmtD(o.inv.date)}\nFecha de la operación: ${fmtD(o.delivered || o.inv.date)}\n\nEmisor: ${fn}\nNIF: ${S.set.nif}\nDomicilio: ${S.set.dir}\n\nCliente: ${c.n}\nNIF: ${c.nif}\nDomicilio: ${c.dir}\n\n${lineas}\n\nBase imponible: ${eur(t.base)}\nIVA 4 %: ${eur(t.iva)}\nTotal: ${eur(t.total)}\n\n${pago}`;
  if (kind === 'recibo') return `RECIBO DE COMPENSACIÓN · RÉGIMEN ESPECIAL DE LA AGRICULTURA, GANADERÍA Y PESCA\n\nN.º ${o.id} · Fecha: ${hoy}\nExpedidor (comprador): ${c.n}${c.z ? ', ' + c.z : ''} · NIF ${c.nif || 'del comprador'}\nTitular de la explotación: ${fn}${pu ? ', ' + pu : ''} · NIF ${S.set.nif || 'del titular'}\nEl titular está acogido al régimen especial de la agricultura, ganadería y pesca.\n\nEntrega:\n${lineas}\n\nImporte de la entrega: ${eur(t.base)}\nCompensación (12 %): ${eur(t.comp)}\nTotal: ${eur(t.total)}\n\nFirma del titular:`;
  if (kind === 'justificante') return `JUSTIFICANTE DE VENTA\n\nN.º ${o.id} · Fecha: ${hoy}\nVende: ${fn}${pu ? ', ' + pu : ''}\nCompra: ${c.n}\n\n${lineas}\n\nTotal: ${eur(t.total)} (venta directa del agricultor, sin IVA)\n${pago}`;
  if (kind === 'dat') return `DOCUMENTO DE ACOMPAÑAMIENTO AL TRANSPORTE\n\nFecha: ${hoy}\nOrigen: ${S.fincas[0].n}${pu ? ', ' + pu : ''} (Málaga) · registro de la explotación del titular\nTitular: ${fn}\nDestino: ${c.n}${c.z ? ', ' + c.z : ''}\nProducto y cantidad:\n${o.items.map(i => `  ${name(prod(i.p))}: ${num(i.kg)} kg`).join('\n')}\nTransporte: ${ENTREGAS[o.e] || ''}`;
  return `CONTRATO ALIMENTARIO (modelo para revisar con tu asesor)\n\nVendedor: ${fn}, productor${pu ? ' de ' + pu : ''}${S.set.nif ? ' · NIF ' + S.set.nif : ''}\nComprador: ${c.n}${c.nif ? ' · NIF ' + c.nif : ''}\nProducto: fruta subtropical, según pedidos\nPrecio: el de cada pedido, nunca inferior al coste efectivo de producción del vendedor\nPago: como máximo a 30 días desde la entrega (producto perecedero)\nDuración: campaña en curso\nFecha: ${hoy}\n\nFirmas:`;
}
function papeles(o){
  const c = cli(o.c), gen = (o.reg || S.set.regimen) === 'general';
  const acum = S.orders.filter(x => x.c === o.c && !['rechazado','nuevo'].includes(x.st)).reduce((a, x) => a + tot(x).total, 0) + (S.prev[o.c] || 0);
  const docs = [];
  if (gen) docs.push(o.inv ? ['factura', 'Factura ' + o.inv.num, 'Con IVA del 4 % de la fruta fresca. Mándasela a tu cliente y entra en el paquete de tu gestor.'] : ['emitir', 'Factura', 'Todavía sin hacer. Se numera sola, en orden, y el número ya no cambia.']);
  else if (c.t === 'neg') docs.push(['recibo', 'Recibo de compensación agraria (12 %)', 'En el régimen agrario no haces factura: el comprador emite este recibo y tú lo firmas. Jarquía lo deja relleno.']);
  else docs.push(['justificante', 'Justificante de venta', 'En el régimen agrario la venta a particulares no lleva factura. Si el cliente quiere un papel, este le sirve.']);
  docs.push(['dat', 'Documento de acompañamiento al transporte', 'Para que la fruta viaje con su origen acreditado.']);
  if (acum >= 1000) docs.push(['contrato', 'Contrato alimentario', `Con este cliente llevas ${eur(acum)} esta campaña: la ley de la cadena pide contrato por escrito antes de entregar.`]);
  const card = ([k, title, note], i) => {
    if (k === 'emitir') { const miss = invoiceMissing(c); return `<div class="card"><h3 class="h3">${title}</h3><p class="muted">${note}</p>${miss.length ? `<p class="warn">Para hacerla falta ${esc(miss.join(', '))}. Tus datos van en Más → Facturación; los del cliente, en Más → Clientes.</p>` : `<button class="btn y wide" type="button" data-emit="${o.id}">Hacer la factura</button>`}</div>`; }
    const txt = docText(k, o), subj = title + ' · ' + (S.farmer.n || 'Jarquía');
    const wa = c.tel ? `<a class="btn alt small" href="${esc(waLink(txt, c.tel))}" target="_blank" rel="noopener noreferrer">Mandar por WhatsApp</a>` : '';
    const mail = c.email ? `<a class="btn alt small" href="${esc('mailto:' + encodeURIComponent(c.email) + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(txt))}">Mandar por email</a>` : '';
    return `<div class="card"><h3 class="h3">${esc(title)}</h3><p class="muted">${esc(note)}</p><details><summary>Ver el documento</summary>${k === 'factura' ? '<p class="draft">Borrador sin validez fiscal. La factura definitiva la emite un programa de facturación que cumpla Verifactu.</p>' : ''}<div class="paper" id="doc-${i}">${esc(txt)}</div></details><div class="btns">${wa}${mail}<button class="btn alt small" type="button" data-copy="doc-${i}">Copiar texto</button></div>${!c.tel && !c.email ? '<p class="muted">Pon el teléfono o el email del cliente en Más → Clientes para mandárselo desde aquí.</p>' : ''}</div>`;
  };
  openSheet(`<h2>Papeles del pedido ${o.id}</h2><p class="muted">${esc(c.n)}</p>` + docs.map(card).join('') + `<button class="btn wide" type="button" data-close="1">Cerrar</button><p class="muted">Modelos para revisar con tu gestor antes de usarlos de verdad.</p>`, 'Papeles');
}
function paySheet(o){
  const pend = pendingOf(o), m0 = o.pay.m || 'Transferencia';
  openSheet(`<h2>Apuntar cobro</h2><p class="muted">${esc(cli(o.c).n)} · falta por cobrar ${eur(pend)}</p>
  <label for="payAmt">Cuánto has cobrado (€)</label><input type="number" id="payAmt" min="0.01" step="0.01" inputmode="decimal" value="${pend}">
  <label>Cómo</label><div class="chips">${PAGOS.map(m => `<button class="chip" type="button" data-pm="${m}" aria-pressed="${m === m0}">${m}</button>`).join('')}</div>
  <label for="payDate">Cuándo</label><input type="date" id="payDate" value="${isoDays(0)}" max="${isoDays(0)}">
  <p class="muted">Si es una transferencia, apúntalo cuando la veas en tu banco.</p>
  <div class="btns"><button class="btn y" type="button" id="savePay" data-id="${o.id}">Guardar el cobro</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Apuntar cobro');
}

/* ---------- para el gestor ---------- */
let gestorPeriod = 'tri';
function periodRange(k){
  const d = new Date(), y = d.getFullYear(), m = d.getMonth(), q = Math.floor(m / 3);
  const iso = (yy, mm, dd) => new Date(Date.UTC(yy, mm, dd)).toISOString().slice(0, 10);
  if (k === 'mes') return [iso(y, m, 1), iso(y, m + 1, 0), 'este mes'];
  if (k === 'mesant') return [iso(y, m - 1, 1), iso(y, m, 0), 'el mes pasado'];
  if (k === 'triant') return [iso(y, q * 3 - 3, 1), iso(y, q * 3, 0), 'el trimestre pasado'];
  return [iso(y, q * 3, 1), iso(y, q * 3 + 3, 0), 'este trimestre'];
}
function gestorRows(){ const [a, b] = periodRange(gestorPeriod); return S.orders.filter(o => o.st === 'entregado' && o.delivered >= a && o.delivered <= b); }
function gestorSum(rows){ return rows.reduce((s, o) => { const t = tot(o); s.base += t.base; s.comp += t.comp; s.iva += t.iva; s.total += t.total; s.cob += paidOf(o); return s; }, {base:0, comp:0, iva:0, total:0, cob:0}); }
function gestorCSV(rows){
  const n2 = x => String(r2(x).toFixed(2)).replace('.', ',');
  const q = v => { const t = String(v == null ? '' : v); return /[;"\n]/.test(t) || /^[=+\-@]/.test(t) ? '"' + t.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"' : t; };
  const head = ['Fecha entrega','Documento','Cliente','NIF cliente','Tipo','Kg','Base','IVA 4%','Compensacion 12%','Total','Forma de pago','Fecha de pago','Cobrado','Fecha cobro'];
  const lines = rows.map(o => { const c = cli(o.c), t = tot(o), last = (o.pay.paid || [])[o.pay.paid.length - 1];
    return [o.delivered, o.inv ? 'Factura ' + o.inv.num : ((o.reg || S.set.regimen) === 'general' ? 'Sin factura' : (c.t === 'neg' ? 'Recibo ' + o.id : 'Justificante ' + o.id)), c.n, c.nif, c.t === 'neg' ? 'Negocio' : 'Particular', n2(t.kg), n2(t.base), n2(t.iva), n2(t.comp), n2(t.total), o.pay.m || '', dueOf(o), n2(paidOf(o)), last ? last.date : ''].map(q).join(';'); });
  return '﻿' + [head.join(';'), ...lines].join('\r\n');
}
async function shareFile(txt, fname, type, okMsg){
  try { const file = new File([txt], fname, {type}); if (navigator.canShare && navigator.canShare({files:[file]})) { await navigator.share({files:[file], title:fname}); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type})); a.download = fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast(okMsg); } catch (e) { toast('No se ha podido guardar el archivo'); }
}

/* ---------- ver mejor ---------- */
function applyView(){ const r = document.documentElement; r.style.setProperty('--fs', {n:'100%', l:'118.75%', xl:'137.5%'}[S.set.fs] || '100%'); r.classList.toggle('fs-l', S.set.fs === 'l'); r.classList.toggle('fs-xl', S.set.fs === 'xl'); r.classList.toggle('hc', !!S.set.hc); }
function readAloud(){
  const sy = window.speechSynthesis; if (!sy) return;
  if (sy.speaking) { sy.cancel(); return; }
  const src = !$('sheet').hidden ? $('panel') : view;
  const txt = src.innerText.replace(/[−+]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 2000); if (!txt) return;
  const u = new SpeechSynthesisUtterance(txt); u.lang = 'es-ES'; u.rate = 0.95;
  const v = sy.getVoices().find(x => /^es(-|_)ES/i.test(x.lang)) || sy.getVoices().find(x => /^es/i.test(x.lang)); if (v) u.voice = v;
  sy.speak(u);
}

/* ---------- formularios ---------- */
function addClientSheet(id){
  const c = id ? S.clients.find(x => x.id === id) : null; const v = k => esc(c ? c[k] || '' : '');
  const tp = c ? c.t : 'part';
  openSheet(`<h2>${c ? 'Editar cliente' : 'Nuevo cliente'}</h2><label for="cn" class="first">Nombre</label><input type="text" id="cn" maxlength="60" autocomplete="off" value="${v('n')}">
  <label>Tipo</label><div class="chips"><button class="chip" type="button" data-ctype="part" aria-pressed="${tp === 'part'}">Particular</button><button class="chip" type="button" data-ctype="neg" aria-pressed="${tp === 'neg'}">Negocio</button></div>
  <label for="cz">Pueblo o zona</label><input type="text" id="cz" maxlength="40" value="${v('z')}">
  <label for="ct">Teléfono para WhatsApp (opcional)</label><input type="tel" id="ct" maxlength="16" inputmode="tel" autocomplete="off" value="${v('tel')}">
  <label for="ce">Email (opcional, para mandarle facturas)</label><input type="email" id="ce" maxlength="80" inputmode="email" autocomplete="off" value="${v('email')}">
  <label for="cnif">NIF (solo si quiere factura)</label><input type="text" id="cnif" maxlength="12" autocomplete="off" autocapitalize="characters" value="${v('nif')}">
  <label for="cdir">Dirección fiscal (solo si quiere factura)</label><input type="text" id="cdir" maxlength="120" autocomplete="off" value="${v('dir')}">
  <p class="muted">Se guarda solo en este móvil. Pídele permiso a tu cliente para guardar sus datos.</p>
  <div class="btns"><button class="btn" type="button" id="saveCli" data-id="${c ? esc(c.id) : ''}">Guardar</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, c ? 'Editar cliente' : 'Nuevo cliente');
}
function newOrderSheet(){
  if (!S.clients.length) { toast('Añade antes un cliente en Más'); return; }
  const av = P.filter(p => S.stock[p.id] > 0);
  if (!av.length) { toast('No tienes nada en el almacén'); return; }
  openSheet(`<h2>Apuntar un pedido</h2><label for="oc" class="first">Cliente</label><select id="oc">${S.clients.map(c => `<option value="${esc(c.id)}">${esc(c.n)}</option>`).join('')}</select>
  <label for="op">Fruta</label><select id="op">${av.map(p => `<option value="${p.id}">${name(p)} (tienes ${num(S.stock[p.id])} kg)</option>`).join('')}</select>
  <label for="ok">Kilos</label><input type="number" id="ok" min="1" max="99999" step="1" inputmode="numeric" value="10">
  <div class="btns"><button class="btn" type="button" id="saveOrder">Guardar el pedido</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Apuntar un pedido');
}
function welcome(){
  zonaElegida = '';
  openSheet(`<div class="welcome"><img class="scene photo" src="fotos/bienvenida-aguacate-mar.jpg" alt="Aguacate en el árbol, con bancales y el mar al fondo" width="960" height="450"><h2>Te damos la bienvenida a Jarquía</h2><ol class="steps"><li><span class="tile">${mic(26)}</span>Apunta lo que coges, hablando</li><li><span class="tile">${ai('vender')}</span>Ofrécelo a tus clientes por WhatsApp</li><li><span class="tile">${ai('euro')}</span>Cobra y ten los papeles hechos</li></ol></div>
  <label for="wn">Tu nombre</label><input type="text" id="wn" maxlength="40" autocomplete="given-name">
  ${puebloField('wp', '', '')}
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
  fr.onload = () => { try { const d = JSON.parse(fr.result); if (!valid(d)) throw new Error('no'); d.clients = d.clients.slice(0, 2000).map(c => ({id:clean(c.id, 40), n:clean(c.n, 60), t:c.t === 'neg' ? 'neg' : 'part', z:clean(c.z, 40), tel:clean(c.tel, 16), email:clean(c.email, 80), nif:clean(c.nif, 12), dir:clean(c.dir, 120)})); d.farmer = {n:clean(d.farmer.n, 40), pueblo:clean(d.farmer.pueblo, 40), zona:Object.prototype.hasOwnProperty.call(ZONAS, d.farmer.zona) ? d.farmer.zona : '', ...(okFoto(d.farmer.foto) ? {foto:d.farmer.foto} : {})}; d.fincas = d.fincas.slice(0, 10).map((f, i) => ({id:clean(f.id, 20) || 'f' + (i + 1), n:clean(f.n, 40), al:Array.isArray(f.al) ? f.al.map(a => norm(clean(a, 20))) : []})); Object.keys(d.stock).forEach(k => { if (!prod(k)) delete d.stock[k]; else d.stock[k] = Math.max(0, Number(d.stock[k]) || 0); }); d.orders = d.orders.filter(o => Array.isArray(o.items)).map((o, n) => ({...o, id:Number.isSafeInteger(Number(o.id)) && Number(o.id) > 0 ? Number(o.id) : Date.now() + n, items:o.items.filter(i => prod(i.p)).map(i => ({p:i.p, kg:Math.max(0, Number(i.kg) || 0), pr:Math.max(0, Number(i.pr) || 0)}))})); S = upgrade({...blank(), ...d}); save(); render(); toast('Copia recuperada'); } catch (e) { toast('Ese archivo no es una copia de Jarquía'); } };
  fr.readAsText(file);
}

/* ---------- foto de la finca: se reduce en el propio móvil y no sale de él ---------- */
const okFoto = f => typeof f === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f) && f.length < 600000;
function setFoto(file){
  if (!file || !/^image\//.test(file.type)) { if (file) toast('Elige una foto'); return; }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => { const w = Math.min(960, img.naturalWidth), h = Math.round(img.naturalHeight * w / img.naturalWidth); const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
    let q = .75, d = c.toDataURL('image/jpeg', q); while (d.length > 590000 && q > .35) { q -= .1; d = c.toDataURL('image/jpeg', q); }
    if (!okFoto(d)) { toast('No se ha podido usar esa foto'); return; } S.farmer.foto = d; save(); render(); toast('Foto guardada'); };
  img.onerror = () => { URL.revokeObjectURL(url); toast('No se ha podido abrir esa foto'); };
  img.src = url;
}

/* ---------- comprador (vista previa) ---------- */
function buyerTotal(){
  const sel = $('quien'); if (!sel) return;
  const c = cli(sel.value), t = c.t === 'neg' ? 'neg' : 'part'; let base = 0;
  P.forEach(p => { const pr = view.querySelector(`[data-pr="${p.id}"]`); if (pr) pr.innerHTML = `<b class="sticker">${eur(price(p, t) * p.caja)}</b><span class="per">caja de ${p.caja} kg<br>${eur(price(p, t))}/kg</span>`; const q = $('q-' + p.id); if (q) base += Number(q.textContent) * p.caja * price(p, t); });
  const comp = t === 'neg' ? Math.round(base * 12) / 100 : 0;
  $('totBuyer').textContent = eur(base + comp); $('totNote').textContent = comp ? `Incluye ${eur(comp)} de compensación agraria (12 %)` : 'Sin IVA: venta directa del agricultor';
}

/* ---------- eventos ---------- */
/* Sugerencias del pueblo mientras se escribe; tocar una no quita el foco del campo */
document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.puebloInput) pintarSugerencias(e.target); });
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.sug')) e.preventDefault(); });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const ds = b.dataset;
  if (ds.ayuda) { ayudaSheet(ds.ayuda); return; }
  if (ds.pickPueblo) { fijarPueblo(ds.for, ds.pickPueblo); const i = $(ds.for); if (i) i.focus(); return; }
  if (ds.zona && ZONAS[ds.zona]) { if (ds.for === 'fp') { S.farmer.zona = ds.zona; save(); } else zonaElegida = ds.zona; document.querySelectorAll(`[data-zona][data-for="${ds.for}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zona === ds.zona))); return; }
  if (ds.go) { if (ds.sec) openSec.add(ds.sec); if (ds.open) { openSec.add('o-' + ds.open); focusOrd = ds.open; } if (location.hash === '#' + ds.go) render(); else location.hash = ds.go; return; }
  if (ds.close) { closeSheet(); if (ds.focus && $(ds.focus)) $(ds.focus).focus(); return; }
  switch (b.id) {
    case 'micBtn': listen(); return;
    case 'micOk': S.micNote = true; save(); listen(); return;
    case 'useDemo': S.demoVoice = true; save(); render(); listen(); return;
    case 'txtBtn': { const v = clean($('txt').value, 160); if (!v) { $('txt').focus(); return; } startDraft(v); return; }
    case 'pickBtn': draft = {heard:'', mode:'pick', opts:[], p:null, n:1, unit:'cajas', finca:S.fincas[0].id, fruit:null}; sheetDraft(); return;
    case 'okDraft': { const p = prod(draft.p), kg = draft.unit === 'cajas' ? draft.n * p.caja : draft.n; const entry = {id:Date.now(), p:p.id, kg, finca:draft.finca, h:new Date().toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'})};
      S.stock[p.id] += kg; S.log.unshift(entry); S.log = S.log.slice(0, 200); save(); closeSheet(); if (route() === 'cosecha') { render(); } const t = $('txt'); if (t) t.value = '';
      try { if (navigator.vibrate) navigator.vibrate(30); } catch (err) {}
      toast(`Apuntado: ${num(kg)} kg de ${name(p)}`, () => { S.stock[p.id] = Math.max(0, S.stock[p.id] - kg); S.log = S.log.filter(l => l.id !== entry.id); save(); render(); }); return; }
    case 'toastUndo': if (undoFn) undoFn(); undoFn = null; $('toast').hidden = true; return;
    case 'sendBtn': { const av = P.filter(p => S.offer[p.id] && S.stock[p.id] > 0); if (!av.length) { toast('Elige al menos una fruta para ofrecer'); return; }
      const msg = offerMsg();
      openSheet(`<h2>Mensaje para tus clientes</h2><div class="paper" id="msg">${esc(msg)}</div><div class="stackbtns"><a class="btn y" href="${esc(waLink(msg))}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a><button class="btn alt" type="button" data-copy="msg">Copiar mensaje</button></div><p class="muted">WhatsApp se abre con el mensaje escrito y eliges a quién mandarlo. En la versión con cuentas llevará un enlace para pedir con un toque.</p><button class="btn alt wide" type="button" data-close="1">Cerrar</button>`, 'Mensaje para tus clientes'); return; }
    case 'orderBtn': { const c = cli($('quien').value); const items = P.filter(p => $('q-' + p.id) && Number($('q-' + p.id).textContent) > 0).map(p => ({p:p.id, kg:Number($('q-' + p.id).textContent) * p.caja, pr:price(p, c.t === 'neg' ? 'neg' : 'part')}));
      if (!items.length) { toast('Añade al menos una caja'); return; }
      S.orders.unshift({id:S.nextId++, c:c.id, items, st:'nuevo', pay:{st:'pendiente', paid:[], m:''}, e:Number($('ent').value || 0), d:today()}); save(); toast('Pedido recibido'); location.hash = 'pedidos'; return; }
    case 'newOrder': newOrderSheet(); return;
    case 'fotoBtn': $('fotoFile').click(); return;
    case 'fotoDel': delete S.farmer.foto; save(); render(); toast('Foto quitada'); return;
    case 'savePay': { const o = S.orders.find(x => x.id === Number(ds.id)); if (!o) return; const pend = pendingOf(o); const amt = r2(parseFloat(String($('payAmt').value).replace(',', '.')) || 0);
      if (amt <= 0 || amt > pend + 0.005) { toast(`El importe tiene que estar entre 0,01 € y ${eur(pend)}`); $('payAmt').focus(); return; }
      const m = ($('panel').querySelector('[data-pm][aria-pressed=true]') || {}).dataset; const date = /^\d{4}-\d{2}-\d{2}$/.test($('payDate').value) && $('payDate').value <= isoDays(0) ? $('payDate').value : isoDays(0);
      const before = JSON.parse(JSON.stringify(o.pay)); o.pay.paid.push({amt, date, m:(m && m.pm) || 'Transferencia'}); o.pay.m = (m && m.pm) || o.pay.m; o.pay.st = paidOf(o) >= tot(o).total - 0.005 ? 'cobrado' : 'pendiente';
      save(); closeSheet(); render(); toast(o.pay.st === 'cobrado' ? 'Cobrado del todo' : `Cobro parcial apuntado: faltan ${eur(pendingOf(o))}`, () => { o.pay = before; save(); render(); }); return; }
    case 'csvBtn': { const rows = gestorRows(); if (!rows.length) { toast('No hay ventas entregadas en ese periodo'); return; } const [a, bb] = periodRange(gestorPeriod); shareFile(gestorCSV(rows), `jarquia-ventas-${a}-a-${bb}.csv`, 'text/csv', 'Archivo descargado. Mándaselo a tu gestor.'); return; }
    case 'readBtn': readAloud(); return;
    case 'saveOrder': { const p = $('op').value, kg = Math.max(1, Math.min(99999, Math.round(Number($('ok').value) || 0))), c = cli($('oc').value); if (!prod(p)) return;
      S.orders.unshift({id:S.nextId++, c:c.id, items:[{p, kg, pr:price(prod(p), c.t === 'neg' ? 'neg' : 'part')}], st:'nuevo', pay:{st:'pendiente', paid:[], m:''}, e:0, d:today()}); save(); closeSheet(); render(); toast('Pedido apuntado'); return; }
    case 'addCli': addClientSheet(''); return;
    case 'saveCli': { const n = clean($('cn').value, 60); if (!n) { $('cn').focus(); return; } const t = $('panel').querySelector('[data-ctype][aria-pressed=true]').dataset.ctype;
      const em = clean($('ce').value, 80); if (em && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(em)) { toast('Ese email no parece correcto'); $('ce').focus(); return; }
      const data = {n, t, z:clean($('cz').value, 40), tel:clean($('ct').value, 16).replace(/[^\d+ ]/g, ''), email:em, nif:clean($('cnif').value, 12).toUpperCase().replace(/[^0-9A-Z]/g, ''), dir:clean($('cdir').value, 120)};
      const ex = ds.id && S.clients.find(x => x.id === ds.id); if (ex) Object.assign(ex, data); else S.clients.push({id:'c' + Date.now(), ...data});
      save(); closeSheet(); render(); toast('Cliente guardado'); return; }
    case 'exportBtn': exportData(); return;
    case 'importBtn': $('importFile').click(); return;
    case 'sampleBtn': openSheet(`<h2>¿Cargar la finca de ejemplo?</h2><p>Se sustituyen tus datos de este móvil por los de ejemplo. Haz antes una copia si quieres conservarlos.</p><div class="btns"><button class="btn" type="button" id="sampleYes">Sí, cargar</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Cargar ejemplo'); return;
    case 'sampleYes': S = upgrade(sample()); save(); closeSheet(); location.hash = 'inicio'; render(); toast('Finca de ejemplo cargada'); return;
    case 'exitBtn': { const a = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (a && a.exitApp) a.exitApp(); return; }
    case 'wipeBtn': openSheet(`<h2>¿Borrar todos tus datos?</h2><p>Se borra de este móvil todo lo apuntado: cosecha, clientes y pedidos. No se puede deshacer.</p><div class="btns"><button class="btn danger" type="button" id="wipeYes">Sí, borrar todo</button><button class="btn alt" type="button" data-close="1">Cancelar</button></div>`, 'Borrar datos'); return;
    case 'wipeYes': try { localStorage.removeItem(KEY); } catch (err) {} S = upgrade(blank()); closeSheet(); location.hash = 'inicio'; render(); welcome(); return;
    case 'startBlank': { const pu = nombreOficial(clean($('wp').value, 40)), zd = zonaDe(pu);
      if (zd === null && !zonaElegida) { pintarZona('wp', pu, ''); const fs = $('wp-zonaset'); if (fs) { fs.scrollIntoView({block:'center'}); fs.querySelector('button').focus(); } return; }
      S = upgrade(blank(clean($('wn').value, 40), pu)); S.farmer.zona = zd === null ? zonaElegida : (zd || ''); save(); closeSheet(); render(); return; }
    case 'startSample': S = upgrade(sample()); save(); closeSheet(); render(); return;
  }
  if (ds.opt) { if (ds.opt === 'none') { draft.mode = 'none'; draft.opts = []; } else { draft.p = ds.opt; draft.mode = 'ok'; } sheetDraft(); return; }
  if (ds.fruit) { draft.fruit = ds.fruit; const vs = P.filter(x => x.k === draft.fruit); draft.p = vs.length === 1 ? vs[0].id : null; sheetDraft(); return; }
  if (ds.var) { draft.p = ds.var; sheetDraft(); return; }
  if (ds.change) { draft.p = null; draft.fruit = null; draft.mode = 'pick'; sheetDraft(); return; }
  if (ds.n) { draft.n = Math.max(0, Math.min(99999, (draft.n || 0) + Number(ds.n) * (draft.unit === 'kg' ? 5 : 1))); sheetDraft(); return; }
  if (ds.unit) { draft.unit = ds.unit; sheetDraft(); return; }
  if (ds.finca) { draft.finca = ds.finca; sheetDraft(); return; }
  if (ds.ctype) { $('panel').querySelectorAll('[data-ctype]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); return; }
  if (ds.editcli) { const c = S.clients.find(x => x.id === ds.editcli); if (!c) return; addClientSheet(c.id); $('panel').insertAdjacentHTML('beforeend', `<button class="btn danger wide mt" type="button" data-delcli="${esc(c.id)}">Borrar este cliente</button>`); return; }
  if (ds.delcli) { closeSheet(); const c = cli(ds.delcli), idx = S.clients.findIndex(x => x.id === ds.delcli); if (idx < 0) return; const removed = S.clients.splice(idx, 1)[0]; save(); render(); toast(`Borrado: ${c.n}`, () => { S.clients.splice(idx, 0, removed); save(); render(); }); return; }
  if (ds.act) {
    const o = S.orders.find(x => x.id === Number(ds.id)); if (!o) return; const a = ds.act, prev = o.st;
    if (a === 'papeles') { papeles(o); return; }
    if (a === 'aceptar') { const falta = o.items.find(i => (S.stock[i.p] || 0) < i.kg); if (falta) { toast(`No tienes bastante ${name(prod(falta.p))}`); return; }
      o.items.forEach(i => { S.stock[i.p] -= i.kg; }); o.st = 'aceptado'; o.reg = S.set.regimen; save(); render(); toast('Pedido aceptado', () => { o.items.forEach(i => { S.stock[i.p] += i.kg; }); o.st = prev; delete o.reg; save(); render(); }); return; }
    if (a === 'cobrar') { paySheet(o); return; }
    if (a === 'avisado') { openSheet(`<h2>¿Cómo dice que te ha pagado?</h2><p class="muted">Queda apuntado como «dice que ha pagado» hasta que lo veas en tu banco o en tu mano.</p><div class="chips">${PAGOS.map(m => `<button class="chip" type="button" data-avisado="${m}" data-id="${o.id}">${m}</button>`).join('')}</div><button class="btn alt wide" type="button" data-close="1">Cancelar</button>`, 'Aviso de pago'); return; }
    if (a === 'descobrar') { const before = JSON.parse(JSON.stringify(o.pay)); o.pay = {st:'pendiente', paid:[], m:''}; save(); render(); toast('Cobro deshecho', () => { o.pay = before; save(); render(); }); return; }
    if (a === 'rechazar') { o.st = 'rechazado'; save(); render(); toast('Pedido no aceptado', () => { o.st = prev; save(); render(); }); return; }
    if (a === 'entregar') { const pd = o.delivered; o.st = 'entregado'; o.delivered = isoDays(0); save(); render(); toast('Marcado como entregado', () => { o.st = prev; o.delivered = pd; save(); render(); }); return; }
    return;
  }
  if (ds.avisado) { const o = S.orders.find(x => x.id === Number(ds.id)); if (!o) return; o.pay.st = 'avisado'; o.pay.m = ds.avisado; save(); closeSheet(); render(); toast('Apuntado: dice que ha pagado'); return; }
  if (ds.pm) { $('panel').querySelectorAll('[data-pm]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); return; }
  if (ds.emit) { const o = S.orders.find(x => x.id === Number(ds.emit)); if (o) emitInvoice(o); return; }
  if (ds.fsz) { S.set.fs = ds.fsz; save(); applyView(); render(); return; }
  if (ds.reg) { S.set.regimen = ds.reg; save(); render(); return; }
  if (ds.period) { gestorPeriod = ds.period; render(); const g = $('sec-gestor'); if (g) g.scrollIntoView(); return; }
  if (ds.copy) { const txt = $(ds.copy).textContent; try { navigator.clipboard.writeText(txt).then(() => toast('Copiado'), () => toast('No se ha podido copiar')); } catch (err) { toast('No se ha podido copiar'); } return; }
  if (ds.q) { const o = $('q-' + ds.q); const v = Math.max(0, Math.min(999, Number(o.textContent) + Number(ds.d))); o.value = String(v); o.textContent = String(v); buyerTotal(); return; }
});
document.addEventListener('change', e => {
  const t = e.target, ds = t.dataset;
  if (ds.offer) { S.offer[ds.offer] = t.checked; save(); render(); return; }
  if (ds.price) { const v = Math.max(0, Math.min(999, parseFloat(String(t.value).replace(',', '.')) || 0)); S.prices[ds.price] = S.prices[ds.price] || {}; S.prices[ds.price][ds.t] = Math.round(v * 100) / 100; save(); render(); return; }
  if (ds.ent) { S.ent[Number(ds.ent)] = t.checked; save(); render(); return; }
  if (ds.fincaN != null) { const f = S.fincas[Number(ds.fincaN)]; if (f) { f.n = clean(t.value, 40) || f.n; f.al = norm(f.n).split(' ').filter(x => x.length > 3 && !['finca','huerta'].includes(x)); save(); } return; }
  if (t.id === 'fn') { S.farmer.n = clean(t.value, 40); save(); render(); return; }
  if (t.id === 'fp' || t.id === 'wp') { fijarPueblo(t.id, t.value); return; }
  if (t.id === 'demoVoice') { S.demoVoice = t.checked; save(); return; }
  if (t.id === 'hc') { S.set.hc = t.checked; save(); applyView(); return; }
  const SETS = {setNif:['nif', 12], setDir:['dir', 120], setIban:['iban', 34], setEmail:['email', 80], setGestor:['gestor', 80], setSerie:['serie', 6]};
  if (SETS[t.id]) { const [k, max] = SETS[t.id]; let v = clean(t.value, max); if (k === 'nif' || k === 'serie') v = v.toUpperCase().replace(/[^0-9A-Z]/g, ''); if (k === 'iban') v = v.toUpperCase().replace(/[^0-9A-Z ]/g, ''); if ((k === 'email' || k === 'gestor') && v && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v)) { toast('Ese email no parece correcto'); return; } S.set[k] = v; save(); toast('Guardado'); return; }
  if (t.id === 'quien') { buyerTotal(); return; }
  if (t.id === 'cierre') { S.cierre = CIERRES.includes(t.value) ? t.value : CIERRES[0]; save(); render(); return; }
  if (t.id === 'fotoFile') { setFoto(t.files && t.files[0]); t.value = ''; return; }
  if (t.id === 'importFile') { importData(t.files && t.files[0]); t.value = ''; }
});
document.addEventListener('toggle', e => { const d = e.target; if (d.tagName === 'DETAILS' && d.id) { if (d.open) openSec.add(d.id); else openSec.delete(d.id); } }, true);
$('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); });
window.addEventListener('hashchange', () => { closeSheet(); render(); });

/* ---------- sin conexión: se avisa y todo sigue guardándose en el móvil ---------- */
function netState(first){ const off = !navigator.onLine; $('net').hidden = !off; if (!first && off) toast('Sin conexión: lo que apuntes se guarda en este móvil'); }
window.addEventListener('online', () => netState()); window.addEventListener('offline', () => netState());

/* ---------- arranque ---------- */
const stored = load();
S = stored || upgrade(blank());
render(); netState(true);
if (!stored) welcome();
cargarAyudas();
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
const isNative = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
if ('serviceWorker' in navigator && !isNative && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
})();
