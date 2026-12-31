// Página de estreno. Sin dependencias, sin cookies y sin guardar nada en el navegador.
const API = 'https://lrxbqaihvwgefwacmaaw.supabase.co/rest/v1/rpc/', CLAVE = 'sb_publishable_UADap1WdZOPGiLBefjrjlQ_838duQLr';
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const raiz = document.documentElement, lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
// ?mover enseña las animaciones aunque el sistema las tenga quitadas: lo pone el botón «Activar animaciones».
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches && !/[?&]mover/.test(location.search);
raiz.classList.toggle('quieto', quieto);
const NOM = { max: 'Max', pincho: 'Pincho', sol: 'Sol', zas: 'Zas', bon: 'Bon', lola: 'Lola', trece: 'Trece' }, TODOS = Object.keys(NOM);
const dibujo = (a, c) => 'estreno/img/' + a + '-' + c + '.svg';
const pose = (img, a, c) => { if (img) img.src = dibujo(a, c); };
const foto = (a, c) => `<img src="${dibujo(a, c)}" width="200" height="200" alt="">`;

/* ── De dónde viene la visita: ?de=tiktok, utm_source o la web anterior ── */
const DE = (() => {
  const q = new URLSearchParams(location.search), v = (q.get('de') || q.get('utm_source') || '').toLowerCase(), r = document.referrer.toLowerCase(), s = v || r;
  if (!s || (!v && r.includes(location.host))) return 'directo';
  for (const [k, n] of [['tiktok', 'tiktok'], ['instagram', 'instagram'], ['youtu', 'youtube'], ['whatsapp', 'whatsapp'], ['amigo', 'amigo'], ['chatgpt', 'ia'], ['openai', 'ia'], ['claude', 'ia'], ['perplexity', 'ia'], ['gemini', 'ia'], ['copilot', 'ia'], ['google', 'buscador'], ['bing', 'buscador'], ['duckduckgo', 'buscador'], ['ecosia', 'buscador']]) if (s.includes(k)) return n;
  return 'otro';
})();
const EN_CASA = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
// En local, ?prueba enseña el alta sin enviar nada.
const llama = (f, datos) => EN_CASA && /[?&]prueba/.test(location.search) ? Promise.resolve({ ok: true }) : fetch(API + f, { method: 'POST', keepalive: true, headers: { apikey: CLAVE, 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
// Suma uno al recuento del día. No envía nada que identifique a nadie.
const dados = new Set();
const paso = (p) => { if (dados.has(p) || EN_CASA || navigator.globalPrivacyControl) return; dados.add(p); llama('web_step', { p_step: p, p_from: DE }).catch(() => {}); };
paso('visita');

/* ── Correo ── */
const CASI = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.es': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hormail.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'iclud.com': 'icloud.com', 'icloud.con': 'icloud.com' };
let apuntado = false;
function hecho(aqui) {
  apuntado = true;
  $$('form.lista').forEach((f) => {
    const d = document.createElement('div');
    d.className = 'lista hecho';
    d.innerHTML = '<p>Hecho. Te escribimos el día del estreno.</p><button type="button" class="boton">Retar a alguien</button>';
    if (f === aqui) { d.tabIndex = -1; d.setAttribute('role', 'status'); }
    $('button', d).onclick = reta;
    f.replaceWith(d);
    if (f === aqui) d.focus({ preventScroll: true });
  });
  $('.ir').textContent = 'Apuntado';
  document.body.classList.add('dia');
  $('#tit').textContent = '¡Buenos días! Los has despertado.';
  $$('#duermen img').forEach((e) => pose(e, e.dataset.a, 'star'));
  $$('#llegan img').forEach((e) => pose(e, e.dataset.a, 'star'));
  petalos();
}
async function reta() {
  const text = '¿Quién se ha comido la tarta? A ver si lo resuelves:', url = 'https://wizbloom.com/?de=amigo#caso';
  if (navigator.share) { try { await navigator.share({ text, url }); } catch { /* ha cerrado el menú */ } return; }
  window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
}
$$('form.lista').forEach((f) => {
  const c = f.elements.email, b = $('[type=submit]', f), a = $('.aviso', f), fila = $('.fila', f), texto = b.textContent;
  let visto = '';
  const falla = (t) => { a.textContent = t; fila.classList.add('mal'); c.setAttribute('aria-invalid', 'true'); c.focus(); };
  const limpia = () => { a.textContent = ''; fila.classList.remove('mal'); c.removeAttribute('aria-invalid'); };
  c.oninput = limpia;
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (b.disabled) return;
    const email = c.value.trim().toLowerCase(), [quien, dominio = ''] = email.split('@');
    limpia();
    if (!email) return falla('Escribe tu correo para que podamos avisarte.');
    if (!/^[^\s@<>"(),;:]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(email)) return falla('Al correo le falta algo. Ejemplo: nombre@correo.com');
    if (CASI[dominio] && visto !== email) {
      visto = email;
      falla('¿Querías decir ');
      const s = document.createElement('button');
      s.type = 'button';
      s.textContent = quien + '@' + CASI[dominio];
      s.onclick = () => { c.value = s.textContent; f.requestSubmit(); };
      a.append(s, '? Si está bien, pulsa otra vez.');
      return;
    }
    if (f.elements.web.value) return hecho(f);
    b.disabled = true; b.textContent = 'Enviando…';
    try {
      const r = await llama('join_waitlist', { p_email: email, p_from: DE, p_place: f.dataset.sitio });
      if (!r.ok) throw r.status;
      paso('alta');
      hecho(f);
    } catch (x) {
      b.disabled = false; b.textContent = texto;
      falla(x === 400 ? 'Ese correo no parece válido. Revísalo.' : x === 429 ? 'Se está apuntando mucha gente a la vez. Prueba en unos minutos.' : 'No se ha guardado. Comprueba la conexión y pulsa otra vez.');
    }
  };
});

/* Los ojos de Max: siguen al ratón o al dedo; si no hay ninguno, pasean la mirada solos. Al escribir el correo, lo leen. */
const pupilas = $('.pupilas'), maxE = $('.max svg'), correo = $('#correo-portada'), PASEO = [[-1, 0.5], [-1, -0.4], [0, 0], [0.9, 0.5], [1, -0.5], [0, 0]];
let visita = 0, turno = 0;
const gira = (x, y) => { pupilas.style.transform = `translate(${x * 6}px,${y * 4}px)`; };
const fija = (x, y) => {
  const r = maxE.getBoundingClientRect(), dx = x - r.left - r.width / 2, dy = y - r.top - r.height * 0.53, d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / (r.width * 0.6)) / d;
  gira(dx * f, dy * f);
};
const leeCorreo = () => { const r = correo.getBoundingClientRect(); fija(r.left + Math.min(r.width, 20 + correo.value.length * 10), r.top + r.height / 2); };
['pointermove', 'pointerdown'].forEach((n) => addEventListener(n, (e) => { if (scrollY > innerHeight || document.activeElement === correo) return; visita = Date.now(); fija(e.clientX, e.clientY); }, { passive: true }));
['focus', 'input'].forEach((n) => correo.addEventListener(n, leeCorreo));
if (!quieto) setInterval(() => {
  if (document.hidden || scrollY > innerHeight || document.activeElement === correo || Date.now() - visita < 3500) return;
  gira(...PASEO[turno++ % PASEO.length]);
}, 1500);

/* Quien tiene las animaciones quitadas en su sistema ve la versión quieta y puede encenderlas (o volver a quitarlas) aquí */
if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const q = new URLSearchParams(location.search), b = document.createElement('a');
  if (quieto) q.set('mover', '1'); else q.delete('mover');
  if (DE !== 'directo') q.set('de', DE);
  b.className = 'mover'; b.href = location.pathname + (q.size ? '?' + q : ''); b.textContent = quieto ? 'Activar animaciones' : 'Quitar animaciones';
  $('.barra').after(b);
}

/* Botón «Avísame»: lleva al formulario que se esté viendo o abre el suyo */
const panel = $('#panel'), ir = $('.ir');
const cierra = () => { panel.hidden = true; ir.setAttribute('aria-expanded', 'false'); };
const enVista = (e) => { const r = e.getBoundingClientRect(); return r.width && r.top > 60 && r.bottom < innerHeight; };
function pide(e) {
  e.preventDefault();
  if (!panel.hidden) return cierra();
  const f = $$('main form.lista').find(enVista);
  if (f) return f.elements.email.focus();
  panel.hidden = false; ir.setAttribute('aria-expanded', 'true');
  ($('input', panel) || $('button', panel)).focus({ preventScroll: true });
}
ir.onclick = pide; $('.abre').onclick = pide;
$('.saltar').onclick = (e) => { e.preventDefault(); $('#avisame').scrollIntoView({ block: 'center' }); ($('#avisame input') || $('#avisame button')).focus({ preventScroll: true }); };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { cierra(); ir.focus(); } });
document.addEventListener('pointerdown', (e) => { if (!panel.hidden && !e.target.closest('.panel,.ir,.abre')) cierra(); });

function petalos() {
  if (quieto) return;
  const c = ['#FF9DBA', '#FFC94D', '#C9BCF2', '#FFFFFF', '#F4845F'];
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('i'), x = innerWidth * Math.random(), d = 1800 + Math.random() * 1800;
    p.className = 'petalo'; p.style.background = c[i % 5]; document.body.append(p);
    p.animate([{ transform: `translate(${x}px,-3rem) rotate(0)` }, { transform: `translate(${x + (Math.random() - 0.5) * 320}px,${innerHeight + 60}px) rotate(${(Math.random() - 0.5) * 1100}deg)` }], { duration: d, delay: Math.random() * 700, easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'backwards' }).onfinish = () => p.remove();
  }
}

/* Los tres casos. s = quiénes harían cierta la frase; mienten = cuántos mienten, contando a quien ha sido. */
const CASOS=[
{t:'Alguien se ha comido la tarta.',n:'Caso 1 de 3',r:'Solo miente quien se la ha comido. Los demás dicen la verdad.',m:1,q:'lola',
 f:[['lola','¡Ha sido alguien con gafas!',['max','trece']],['trece','Max no ha sido.',['lola','trece','sol']],['max','Sol no ha sido.',['lola','trece','max']],['sol','Trece no ha sido.',['lola','max','sol']]],
 x:'Las gafas las llevan Max y Trece, y a los dos los defiende otra persona. Si dos dicen la verdad, Lola miente.'},
{t:'La impresora está sin papel. Otra vez.',n:'Caso 2 de 3',r:'Solo miente quien lo ha gastado. Fíjate bien en cómo es cada uno.',m:1,q:'zas',
 f:[['pincho','Ha sido Zas o Bon.',['zas','bon']],['zas','Ha sido Pincho o Max.',['pincho','max']],['bon','Quien ha sido estaba de pie.',['pincho','zas','max','lola']],['max','Quien ha sido no tiene bigote.',['zas','bon','max','lola']],['lola','¡Max no ha sido!',['pincho','zas','bon','lola']]],
 x:'Pincho y Zas se contradicen, así que miente uno de los dos. Max descarta a quien lleva bigote: queda Zas.'},
{t:'¿Quién ha regado la planta de plástico?',n:'Caso 3 de 3',r:'Esta vez mienten dos: quien ha sido y alguien que le cubre.',m:2,q:'bon',
 f:[['max','Tiene barba o bigote.',['pincho','bon']],['pincho','Ha sido Zas o Lola.',['zas','lola']],['sol','No lleva gafas.',['pincho','sol','zas','bon','lola']],['zas','Ha sido Sol, Bon o Lola.',['sol','bon','lola']],['lola','¡Sol no ha sido!',['max','pincho','zas','bon','lola','trece']],['trece','Su maceta no es amarilla.',['max','pincho','sol','bon','trece']],['bon','Lleva gafas.',['max','trece']]],
 x:'Con cualquier otro culpable no salen dos mentiras justas. Bon regó y Pincho le cubría.'}];
let nc = 0, el = null, vidas = 2, bien = 0;
const ss = $('#ss'), cm = $('#cm'), cb = $('#cb'), premio = $('#premio');
function caso(foco) {
  const c = CASOS[nc];
  el = null; vidas = 2; premio.hidden = true; ss.classList.remove('todos');
  $('#ct').textContent = c.t; $('#cn').textContent = c.n; $('#cr').textContent = c.r;
  cm.textContent = 'Lee lo que dice cada uno y elige a quién acusas. Tienes dos intentos.';
  cb.textContent = 'Elige a alguien'; cb.disabled = true; cb.onclick = acusa;
  ss.innerHTML = c.f.map(([a, t]) => `<button type="button" aria-pressed="false" data-a="${a}"><span class="dice"><b>${NOM[a]}</b>${t}</span>${foto(a, 'normal')}</button>`).join('');
  $$('button', ss).forEach((b) => { b.onclick = () => {
    paso('caso'); el = b.dataset.a;
    $$('button', ss).forEach((x) => { if (x.disabled) return; x.setAttribute('aria-pressed', x === b); pose($('img', x), x.dataset.a, x === b ? 'think' : 'normal'); });
    cb.disabled = false; cb.textContent = 'Acusar a ' + NOM[el];
  }; });
  if (foco) { $('button', ss).focus({ preventScroll: true }); $('#caso').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); }
}
function acusa() {
  const c = CASOS[nc], ok = el === c.q, b = $(`[data-a=${el}]`, ss);
  if (!ok && --vidas) {
    b.disabled = true; b.classList.add('libre'); b.setAttribute('aria-pressed', 'false'); pose($('img', b), el, 'oops');
    cm.textContent = NOM[el] + ' no ha sido. Te queda un intento.'; cb.disabled = true; cb.textContent = 'Elige a alguien';
    return;
  }
  if (ok) bien++;
  $$('button', ss).forEach((x) => { const a = x.dataset.a; x.disabled = true; x.classList.remove('libre'); x.setAttribute('aria-pressed', a === c.q); pose($('img', x), a, a === c.q ? 'shock' : ok ? 'happy' : 'oops'); });
  cm.textContent = (ok ? 'Caso resuelto. ' : 'Se te ha escapado: ha sido ' + NOM[c.q] + '. ') + c.x;
  // El correo se ofrece justo después del primer caso, cuando ya se ha probado el juego.
  premio.hidden = false;
  cb.textContent = nc < 2 ? 'Siguiente caso' : 'Ver resultado';
  cb.onclick = () => { if (++nc < 3) caso(true); else fin(); };
}
function fin() {
  paso('caso_fin');
  ss.classList.add('todos');
  ss.innerHTML = TODOS.map((a) => `<button type="button" disabled aria-label="${NOM[a]}">${foto(a, bien === 3 ? 'star' : bien ? 'happy' : 'think')}</button>`).join('');
  $('#ct').textContent = bien + ' de 3 casos resueltos.';
  $('#cn').textContent = bien === 3 ? 'Tienes madera.' : bien ? 'Buen olfato.' : 'Mañana será otro día.';
  $('#cr').textContent = bien === 3 ? 'La plantilla ya no se atreve a tocar la nevera.' : 'Puedes volver a intentarlo: ya sabes cómo mienten.';
  cm.textContent = 'Mándaselo a quien presume de pillarlo todo.';
  cb.textContent = 'Retar a alguien'; cb.onclick = reta;
}
caso();

/* ── Jardín: cada acierto añade cosas ── */
const X = { mushrooms: 'Las setas', cat: 'El gato', windmill: 'El molino', birdhouse: 'La casita', gnome: 'El gnomo', snail: 'El caracol', ladybug: 'La mariquita', butterfly: 'La mariposa', sunflowers: 'Los girasoles', bench: 'El banco' }, IDS = Object.keys(X);
const mezclar = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((v) => v[1]);
const ban = $('#ban'), op = $('#op'), di = $('#di');
let cuantos = 6, visto = [];
const planta = (ids) => { ban.innerHTML = ids.map((i, k) => `<img class="brota" style="--i:${k}" src="estreno/img/j-${i}.svg" width="80" height="80" alt="${X[i]}">`).join(''); };
const botones = (l) => { op.innerHTML = l.map(([t, i]) => `<button type="button" class="boton" data-i="${i || ''}">${t}</button>`).join(''); return $$('button', op); };
function mira(foco) {
  visto = mezclar(IDS).slice(0, cuantos); planta(visto);
  di.textContent = `Mira bien las ${cuantos} cosas. Cuando estés, quitamos una y movemos el resto.`;
  const [b] = botones([['Ya me lo sé']]); b.onclick = quita;
  if (foco) b.focus({ preventScroll: true });
}
function quita() {
  paso('jardin');
  const f = visto[(Math.random() * cuantos) | 0];
  ban.style.visibility = 'hidden'; op.innerHTML = ''; di.textContent = 'No mires…';
  setTimeout(() => {
    const quedan = mezclar(visto.filter((i) => i !== f)), nunca = mezclar(IDS.filter((i) => !visto.includes(i)));
    planta(quedan); ban.style.visibility = '';
    // Las respuestas falsas son cosas que nunca estuvieron; si no hay bastantes, algunas que siguen a la vista.
    const falsas = [...nunca, ...quedan].slice(0, 3);
    di.textContent = '¿Qué falta?';
    const bs = botones(mezclar([f, ...falsas]).map((i) => [X[i], i]));
    bs[0].focus({ preventScroll: true });
    bs.forEach((b) => { b.onclick = () => {
      const ok = b.dataset.i === f, tope = cuantos === 9;
      cuantos = ok ? Math.min(9, cuantos + 1) : 6;
      di.textContent = ok ? `Sí: ${X[f].toLowerCase()}. ${tope ? 'Ya no caben más cosas.' : 'Ahora, con una más.'}` : `No. La respuesta era: ${X[f].toLowerCase()}.`;
      ban.insertAdjacentHTML('beforeend', `<img class="brota" src="estreno/img/j-${f}.svg" width="80" height="80" alt="${X[f]}">`);
      const [s] = botones([[ok ? 'Seguir' : 'Otra vez']]); s.onclick = () => mira(true); s.focus({ preventScroll: true });
    }; });
  }, 900);
}
mira();

/* ── La jornada: la hora sale del desplazamiento y mueve todo lo demás ── */
$$('#tarde p').forEach((p) => { p.innerHTML = p.textContent.split(' ').map((w) => `<span>${w}</span>`).join(' '); });
$('#estrellas').innerHTML = Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 61.8) % 100}%" cy="${(i * 37.3) % 75}%" r="${1 + (i % 3) * 0.7}" fill="#FFF3C9"/>`).join('');
const CIELO = [[9, 'FBE6D4', 'FFDCC0'], [11, 'BFE5F2', 'DDF1F5'], [16.5, 'BFE5F2', 'FFEBCB'], [18.8, 'FFB08F', 'FFDDA8'], [20, '745A9C', 'B8698F'], [21.6, '23255C', '4B4A94'], [24, '171A48', '2F3478']].map(([h, a, b]) => [h, ...[a, b].map((c) => [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16)))]);
const tono = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k))})`;
const tren = $('#tren'), pas = $('#pasillo'), fijo = $('.fijo'), salas = $$('.sala', tren), puestos = $$('.sala[data-a]').map((s) => ({ s, a: s.dataset.a, img: $('.quien img', s), pared: $('.pared', s), hojas: $('.hojas', s), cerca: false }));
const palabras = $$('#tarde p').map((p) => ({ p, w: $$('span', p), y: 0 })), vuelta = $('#vuelta'), pasos = $$('#vuelta img'), llegan = $$('#llegan span'), capas = $$('[data-capa]'), nubes = $$('.nube'), solE = $('#sol'), luna = $('#luna'), estrellas = $('#estrellas'), reloj = $('#reloj'), hh = $('#hh'), mm = $('#mm');
const RITMO = 0.72; // Cuánto hay que bajar por cada píxel que avanza la oficina.
const barraMovil = $('meta[name=theme-color]');
// El navegador del móvil pinta la zona de la hora con este color: va con lo que hay arriba. La portada empieza en morado.
let morado = raiz.classList.contains('mueve');
if (morado) setTimeout(() => { morado = false; pinta(); }, 3150);
let yJardin = 0, hitos = [], W, H, viaje = 0, yPas = 0, yVuelta = 0, wVuelta = 0, anterior = '';
const arriba = (e) => { let y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; };
function mide() {
  W = raiz.clientWidth; H = innerHeight;
  if (!quieto) { viaje = Math.max(0, tren.scrollWidth - W); pas.style.height = Math.round(viaje * RITMO + fijo.offsetHeight) + 'px'; }
  yPas = arriba(pas); yJardin = arriba($('#jardin')); puestos.forEach((q) => { q.x = q.s.offsetLeft + q.s.offsetWidth / 2; });
  hitos = $$('[data-hora]').map((s, i) => [arriba(s) - (i > 1 ? H * 0.4 : 0), +s.dataset.hora]);
  hitos.push([Math.max(arriba($('#preguntas')) - H, hitos.at(-1)[0] + 1), 23.5]);
  palabras.forEach((q) => { q.y = arriba(q.p); }); yVuelta = arriba(vuelta); wVuelta = vuelta.offsetWidth;
  anterior = ''; pinta();
}
const tramo = (l, x) => { let i = 0; while (i < l.length - 2 && x > l[i + 1][0]) i++; return [l[i], l[i + 1], lim((x - l[i][0]) / (l[i + 1][0] - l[i][0]))]; };
function pinta() {
  const y = scrollY, [a, b, k] = tramo(hitos, y), h = a[1] + (b[1] - a[1]) * k, m = Math.round(h * 12) * 5, hora = String((m / 60) | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  if (hora !== anterior) {
    anterior = hora; reloj.textContent = hora;
    hh.setAttribute('transform', `rotate(${h * 30} 20 20)`); mm.setAttribute('transform', `rotate(${(m % 60) * 6} 20 20)`);
    const [p, q, j] = tramo(CIELO, h);
    raiz.style.setProperty('--c1', tono(p[1], q[1], j)); raiz.style.setProperty('--c2', tono(p[2], q[2], j)); raiz.style.setProperty('--letra', h > 19.55 ? '#fff' : '#17342A');
    raiz.classList.toggle('de-noche', h > 21);
  }
  const alto = y < yJardin ? (morado && y < H * 0.5 ? '#241F5E' : '#BFE5F2') : raiz.style.getPropertyValue('--c1');
  if (alto !== barraMovil.content) { raiz.style.setProperty('--arriba', alto); barraMovil.content = alto; }
  // El sol cruza el cielo y la luna sale por donde él no está.
  const s = (h - 8) / 12.2, l = lim((h - 20) / 3), sx = W * (0.74 - 0.68 * s), sy = H * (0.62 - 0.5 * Math.sin(Math.PI * lim(s, 0, 1.2)) + 0.75 * lim((h - 17.9) / 1.6));
  solE.style.transform = `translate3d(${sx}px,${sy}px,0)`; solE.style.opacity = h > 21 ? 0 : 1;
  luna.style.transform = `translate3d(${W * (0.68 + 0.08 * l)}px,${H * (1 - 0.84 * l)}px,0)`; estrellas.style.opacity = lim((h - 20.2) / 1.4);
  if (quieto) return;
  nubes.forEach((n, i) => { n.style.transform = `translate3d(${((i * 0.55 + 0.08) * W + y * 0.09 * n.dataset.v) % (W * 1.35) - W * 0.2}px,${(H * n.dataset.y) / 100}px,0)`; n.style.opacity = Math.min(lim(20 - h), lim((y / H - 0.35) * 3)); });
  if (y < H * 1.3) {
    capas.forEach((c) => { c.style.transform = `translate3d(0,${y * c.dataset.capa}px,0)`; });
    llegan.forEach((e, i) => { const t = y / 55 + i; e.style.transform = `translate3d(${-(i - 3) * y * 0.05}px,${-Math.abs(Math.sin(t)) * Math.min(14, y / 8)}px,0) rotate(${Math.sin(t) * Math.min(5, y / 20)}deg)`; });
  }
  const largo = viaje * RITMO;
  if (y > yPas - H && y < yPas + largo + H) {
    // La oficina entra como una ventana que se abre hasta llenar la pantalla.
    const v = 1 - lim((y - yPas + H * 0.85) / (H * 0.85));
    fijo.style.clipPath = v > 0 ? `inset(${v * 6}% ${v * 16}% 0 round ${v * 5}rem ${v * 5}rem 0 0)` : 'none';
    const px = lim(y - yPas, 0, largo) / RITMO;
    tren.style.transform = `translate3d(${v * W * 0.16 - px}px,0,0)`;
    if (px > W * 0.5) paso('oficina');
    puestos.forEach((q, i) => {
      const d = (q.x - px - W / 2) / W;
      if (Math.abs(d) > 1.4) return;
      const lejos = lim(Math.abs(d) * 2), t = px / 60 + i, cerca = Math.abs(d) < 0.3;
      q.img.style.transform = `translate3d(${d * W * 0.1}px,${-Math.abs(Math.sin(t)) * lejos * 18}px,0) rotate(${Math.sin(t) * lejos * 6}deg)`;
      q.pared.style.transform = `translate3d(${d * W * 0.05}px,0,0)`; q.hojas.style.transform = `translate3d(${d * W * 0.32}px,0,0)`;
      if (q.cerca !== cerca) { q.cerca = cerca; pose(q.img, q.a, cerca ? 'happy' : 'normal'); }
    });
  }
  if (y > palabras[0].y - H * 1.2 && y < yVuelta + H) {
    palabras.forEach((q) => { const f = lim((H * 0.9 - (q.y - y)) / (H * 0.42)) * q.w.length; q.w.forEach((x, i) => { x.style.opacity = 0.18 + 0.82 * lim(f - i); }); });
    const g = lim((H * 1.05 - (yVuelta - y)) / (H * 1.1));
    vuelta.style.transform = `translate3d(${-wVuelta + g * (W + wVuelta)}px,0,0)`;
    pasos.forEach((e, i) => { const t = g * 32 + i; e.style.transform = `translate3d(0,${-Math.abs(Math.sin(t)) * 12}px,0) rotate(${Math.sin(t) * 5}deg)`; });
  }
}
let pend = false;
addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; pinta(); }); } }, { passive: true });
// En el móvil, la barra del navegador cambia el alto al bajar: solo se vuelve a medir si cambia el ancho.
let ancho = innerWidth;
addEventListener('resize', () => { if (innerWidth !== ancho || matchMedia('(hover:hover)').matches) { ancho = innerWidth; mide(); } });
let espera; new ResizeObserver(() => { clearTimeout(espera); espera = setTimeout(mide, 60); }).observe($('main'));
mide(); document.fonts.ready.then(mide);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); paso('final'); } }, { threshold: 0.5 }).observe($('#avisame'));
// El resto de caras se piden cuando la página ya está quieta.
const previa = () => TODOS.forEach((a) => ['happy', 'think', 'oops', 'shock', 'star'].forEach((c) => { new Image().src = dibujo(a, c); }));
addEventListener('load', () => ('requestIdleCallback' in window ? requestIdleCallback(previa, { timeout: 4000 }) : setTimeout(previa, 1500)));
if (location.hash === '#caso') addEventListener('load', () => $('#caso').scrollIntoView());
