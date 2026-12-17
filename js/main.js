'use strict';

/* ------------------------------------------------------------------
   SETTINGS: put your WhatsApp number here (country code, digits only).
   Example: '919876543210'. Leave empty until you have it.
------------------------------------------------------------------ */
const CONFIG = {
  whatsappNumber: ''
};

/* ---------------- Live chat demo ---------------- */
const SCENES = {
  lead: {
    sub: 'Online · Rohan Kapoor · Real Estate Lead',
    steps: [
      ['sys', 'New WhatsApp enquiry from Rohan Kapoor'],
      ['usr', 'Hi, I saw the 3BHK in Sector 150. Is it still available?'],
      ['ai', 'Yes! Is your budget around ₹1.2 crore?'],
      ['usr', 'Yes, around that.'],
      ['ai', 'Great. Would Saturday 11 AM work for a site visit?'],
      ['usr', 'Yes, perfect.'],
      ['ai', 'Booked for Saturday 11 AM. Lead saved to your CRM.']
    ]
  },
  support: {
    sub: 'Online · Website chat · 11:40 PM',
    steps: [
      ['sys', 'Visitor on website, after office hours'],
      ['usr', 'Do you have a 2BHK under 80 lakh?'],
      ['ai', 'Yes, 3 options match. Shall I send the brochure?'],
      ['usr', 'Yes please.'],
      ['ai', 'Sent. Our team will call you at 9 AM.']
    ]
  },
  voice: {
    sub: 'Online · Missed call · Auto follow-up',
    steps: [
      ['sys', 'Missed call from +91 98201 ••••• (auto-triggered WhatsApp)'],
      ['ai', 'Hi Rohan, sorry we missed your call! Are you looking for a 3BHK site visit this weekend?'],
      ['usr', 'Yes, Sunday if possible.'],
      ['ai', 'Sunday 11 AM noted. Our agent will confirm shortly.']
    ]
  }
};

function initLiveDemo() {
  const chat = document.getElementById('chat');
  const sub = document.getElementById('sub');
  const playBtn = document.getElementById('play');
  const tabs = document.querySelectorAll('.tab[data-scene]');
  if (!chat || !sub || !playBtn) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = false;
  let token = 0;

  function bubble(cls, text) {
    const d = document.createElement('div');
    d.className = 'bub ' + cls;
    d.textContent = text;            // textContent only, never innerHTML
    chat.appendChild(d);
    return d;
  }

  function typing() {
    const d = document.createElement('div');
    d.className = 'bub ai';
    for (let i = 0; i < 3; i++) {
      const s = document.createElement('span');
      s.className = 'dot';
      d.appendChild(s);
    }
    d.appendChild(document.createTextNode('\u00a0 AI drafting reply'));
    chat.appendChild(d);
    return d;
  }

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  async function run(key) {
    const my = ++token;
    const scene = SCENES[key];
    sub.textContent = scene.sub;
    while (my === token) {
      chat.replaceChildren();
      for (const [who, text] of scene.steps) {
        while (paused && my === token) await wait(300);
        if (my !== token) return;
        if (who === 'ai' && !reduceMotion) {
          const t = typing();
          await wait(1200);
          if (my !== token) return;
          t.remove();
        }
        bubble(who, text);
        await wait(who === 'sys' ? 1000 : 1300);
      }
      await wait(3500);
    }
  }

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(t => {
        const on = t === btn;
        t.classList.toggle('on', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      run(btn.dataset.scene);
    });
  });

  playBtn.addEventListener('click', () => {
    paused = !paused;
    playBtn.textContent = paused ? 'Play' : 'Pause';
  });

  run('lead');
}

/* ---------------- Contact form → WhatsApp ----------------
   Nothing is sent to any server. The visitor's own WhatsApp opens
   with the message filled in, and they choose to send it.        */
function initContactForm() {
  const btn = document.getElementById('send-query');
  if (!btn) return;
  const note = document.createElement('p');
  note.setAttribute('role', 'status');
  note.style.cssText = 'margin:0;font-size:14px;color:#A1A1A6';
  btn.after(note);

  const val = id => (document.getElementById(id)?.value || '').trim().slice(0, 500);

  btn.addEventListener('click', () => {
    const name = val('f-name');
    const msg = val('f-msg');
    if (!name || !msg) {
      note.textContent = 'Please add your name and what you would like to automate.';
      return;
    }
    const number = String(CONFIG.whatsappNumber).replace(/\D/g, '');
    if (!number) {
      note.textContent = 'This form is not connected yet. Please reach us using the contact details on this page.';
      return;
    }
    const text = `Hi, I'm ${name}` +
      (val('f-business') ? ` from ${val('f-business')}` : '') +
      (val('f-phone') ? ` (${val('f-phone')})` : '') +
      `.\n\n${msg}`;
    const url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener,noreferrer');
    note.textContent = 'Opening WhatsApp…';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLiveDemo();
  initContactForm();
});
