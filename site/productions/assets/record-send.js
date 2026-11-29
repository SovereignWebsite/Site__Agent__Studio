// Record and send: after the player has recorded a film in this browser (the Record and send button), send the file
// to c.productions with SG/Send, encrypted here before it leaves (sgsend.js). The person sending types their own SG/Send
// access token once: at the owner's word (Dinis Cruz, 29 Nov 2026, "It's okay to just save it on local storage. I'm the
// only one using this iPad") it is kept in this browser's localStorage after a successful send and filled in next time,
// until "Forget the saved token". It goes only to SG/Send with the upload and is never sent to this site. They get a
// short code to give to c.productions, who fetches the file (_build/fetch_transfer.py), checks it and
// passes it on for publishing. Recording here is the hand-over: the owner chooses the exact version. By c.productions.
// At the owner's word (Dinis Cruz, 29 Nov 2026: "if I click save and send ... I just want to send it straight away
// ... maybe have a stop button"), a recording made here is sent as soon as it stops when a token is already saved,
// with a Stop sending button that aborts the upload; with no saved token, or a file picked by hand, it asks first.
// Change by c.productions-build.
import { sendFile, SERVICES } from './sgsend.js';
const host = document.querySelector('[data-player]');
const KEY = 'sws.sgsend.access';
const saved = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const keep = (v) => { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch {} };
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
function panel(blob, filename, auto = false) { document.querySelector('.sendbox')?.remove();
  const service = el('select', { id: 'rs-service' }, ...SERVICES.map((s) => el('option', { value: s, textContent: s })));
  const access = el('input', { id: 'rs-access', type: 'password', autocomplete: 'off', spellcheck: false, placeholder: 'your SG/Send access token', value: saved() });
  const forget = el('button', { type: 'button', textContent: 'Forget the saved token', hidden: !saved() });
  forget.addEventListener('click', () => { keep(''); access.value = ''; forget.hidden = true; access.focus(); });
  const send = el('button', { type: 'button', className: 'primary', textContent: 'Send it to c.productions' }), stage = el('p', { className: 'meta' }); stage.setAttribute('role', 'status');
  const result = el('div'), stop = el('button', { type: 'button', textContent: 'Stop sending', hidden: true }); let ctl = null;
  stop.addEventListener('click', () => { if (ctl) ctl.abort(); });
  const go = async () => {
    send.disabled = true; stage.textContent = ''; result.replaceChildren(); ctl = new AbortController(); stop.hidden = false;
    try {
      const r = await sendFile({ blob, filename, service: service.value, access: access.value.trim(), signal: ctl.signal, onStage: (t, f) => { if (!ctl.signal.aborted) stage.textContent = `${t} (${Math.round(f * 100)}%)`; } });
      if (ctl.signal.aborted) throw new DOMException('stopped', 'AbortError');
      stop.hidden = true;
      keep(access.value.trim()); forget.hidden = false;
      const code = el('code', { textContent: r.token, className: 'big' }), copy = el('button', { type: 'button', textContent: 'Copy the code' });
      copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(`${r.token} (${service.value})`); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select and copy it'; } });
      result.replaceChildren(el('p', {}, el('strong', { textContent: 'Sent. ' }), 'Give c.productions this code in the chat (and say it is on ', el('code', { textContent: service.value }), '). Anyone with it can open the file, so share it only there.'), el('p', {}, code, ' ', copy));
    } catch (x) { stop.hidden = true; stage.textContent = ctl.signal.aborted ? 'Stopped. Nothing was sent; the upload was cancelled. The recording is still here: send it or save it when you are ready.' : `Not sent: ${x.message}`; send.disabled = false; }
  };
  send.addEventListener('click', go);
  (document.querySelector('.rs-pick') || host).after(el('section', { className: 'sendbox' },
    el('h3', { textContent: 'Send this recording' }),
    el('p', {}, `${filename}, ${(blob.size / 1048576).toFixed(1)} MB. ${auto && saved() ? 'It is being sent now; press Stop sending if you want to watch it first.' : 'Watch it above first.'} This exact recording is what will be published once you sign the drafts.`),
    el('label', { htmlFor: 'rs-service', textContent: 'SG/Send service ' }), service,
    el('p', {}, el('label', { htmlFor: 'rs-access', textContent: 'Your SG/Send access token ' }), access, ' ', forget),
    el('details', {}, el('summary', { textContent: 'What happens to the access token?' }), el('p', { textContent: 'After a successful send it is saved in this browser, on this device only (its local storage), so it is filled in next time; “Forget the saved token” removes it at once. It is sent only to the SG/Send service you chose, with the upload: never to this site, never in a link. Anyone who can use this browser can use it, so save it only on a device that is yours alone. The file is encrypted in this browser before it leaves.' })),
    send, ' ', stop, stage, result));
  if (auto && access.value.trim()) { stage.textContent = 'Sending at once with your saved token.'; go(); }
}
host?.addEventListener('recorded', (ev) => panel(ev.detail.blob, ev.detail.filename, true));
// a recording saved earlier (or made in another tab) can be sent too: pick the file
if (host) {
  const pick = el('input', { type: 'file', id: 'rs-file', accept: 'video/*' });
  pick.addEventListener('change', () => { const f = pick.files[0]; if (f) panel(f, f.name); });
  host.after(el('p', { className: 'meta rs-pick' }, el('label', { htmlFor: 'rs-file', textContent: 'Or send a recording you saved: ' }), pick));
}
