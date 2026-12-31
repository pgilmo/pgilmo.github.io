const API = 'https://lrxbqaihvwgefwacmaaw.supabase.co/rest/v1/rpc/', CLAVE = 'sb_publishable_UADap1WdZOPGiLBefjrjlQ_838duQLr';
const el = (id) => document.getElementById(id), token = new URLSearchParams(location.search).get('t') || '';
const di = (t, p) => { el('t').textContent = t; el('p').textContent = p; };
if (!/^[0-9a-f-]{36}$/i.test(token)) {
  di('A este enlace le falta algo.', 'Ábrelo desde el correo que te enviamos o escríbenos a wizbloom.app@gmail.com y te borramos.');
  el('b').hidden = true;
}
el('b').onclick = async () => {
  el('b').disabled = true;
  try {
    const r = await fetch(API + 'leave_waitlist', { method: 'POST', headers: { apikey: CLAVE, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: token }) });
    if (!r.ok) throw r;
    di('Correo borrado.', 'Ya no estás en la lista.');
    el('b').hidden = true;
  } catch {
    el('b').disabled = false;
    el('p').textContent = 'No hemos podido borrarlo. Comprueba la conexión y vuelve a pulsar, o escríbenos a wizbloom.app@gmail.com.';
  }
};
