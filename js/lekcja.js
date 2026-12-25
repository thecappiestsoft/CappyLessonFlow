/* CappyLessonFlow – przebieg lekcji, przenoszenie nadwyżki, raport i wczytywanie planu z tekstu. Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const F = {}, MIN = 60000;
  /* przebieg: {planId, tytul, klasa, date, minutes, steps:[{id,name,icon,plan,cel}], i, czas:{id:ms}, od:chwila|null} */
  F.nowy = (plan, klasa, date) => ({ planId: plan.id, tytul: plan.title, klasa: klasa || '', date, minutes: plan.minutes, steps: plan.steps.map(s => ({ id: s.id, name: s.name, icon: s.icon, plan: s.min, cel: s.min })), i: 0, czas: {}, od: null });
  F.minelo = (r, j, t) => (r.czas[r.steps[j].id] || 0) + (j === r.i && r.od != null ? Math.max(0, t - r.od) : 0);
  F.razem = (r, t) => r.steps.reduce((a, s, j) => a + F.minelo(r, j, t), 0);
  F.zostalo = (r, t) => r.steps[r.i].cel * MIN - F.minelo(r, r.i, t);
  const domknij = (r, t) => { if (r.od != null) { r.czas[r.steps[r.i].id] = F.minelo(r, r.i, t); r.od = t; } };
  F.start = (r, t) => { if (r.od == null) r.od = t; }; F.pauza = (r, t) => { domknij(r, t); r.od = null; };
  F.idz = (r, j, t) => { if (j < 0 || j >= r.steps.length) return false; domknij(r, t); r.i = j; return true; };
  F.dodaj = (r, n) => { const s = r.steps[r.i]; s.cel = Math.max(1, Math.min(180, s.cel + n)); };
  /* o ile minut lekcja wyjdzie poza dzwonek, gdyby kolejne etapy trwały tyle, ile mają (ujemne = zapas) */
  F.poDzwonku = (r, t) => { const kol = r.steps.slice(r.i + 1).reduce((a, s) => a + s.cel, 0) * MIN; return (F.razem(r, t) + Math.max(0, F.zostalo(r, t)) + kol) / MIN - r.minutes; };
  /* skraca kolejne etapy od najbliższego, żaden nie spada poniżej minuty; zwraca to, czego nie dało się odjąć */
  F.skroc = (r, n) => { for (let j = r.i + 1; j < r.steps.length && n > 0; j++) { const s = r.steps[j], z = Math.min(n, Math.max(0, s.cel - 1)); s.cel -= z; n -= z; } return n; };
  F.mozna = r => r.steps.slice(r.i + 1).reduce((a, s) => a + Math.max(0, s.cel - 1), 0);
  F.koniec = (r, t, id) => { F.pauza(r, t); return { id, planId: r.planId, title: r.tytul, date: r.date, class: r.klasa, minutes: r.minutes, steps: r.steps.map(s => ({ id: s.id, name: s.name, icon: s.icon, plan: s.plan, actual: Math.round((r.czas[s.id] || 0) / MIN * 10) / 10 })) }; };
  const mediana = l => { const a = l.slice().sort((x, y) => x - y), n = a.length; return n ? n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2 : 0; }; F.mediana = mediana;
  /* rodzaj etapu to jego ikona; pominięte etapy (0 minut) się nie liczą; ostatnie 10 przebiegów każdego rodzaju */
  F.raport = runs => { const w = {}; runs.slice().sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0).forEach(r => r.steps.forEach(s => { if (!s.actual) return; const q = w[s.icon] = w[s.icon] || []; if (q.length < 10) q.push(s.actual - s.plan); })); return Object.entries(w).map(([icon, l]) => ({ icon, ile: l.length, roznica: Math.round(mediana(l) * 10) / 10 })).sort((a, b) => b.roznica - a.roznica); };
  F.sugestie = runs => F.raport(runs).filter(x => Math.abs(x.roznica) > 2 && x.ile > 1);
  /* plan z listy punktów: „5 min Rozgrzewka”, „Rozgrzewka – 5 min”, „1. Rozgrzewka (5)” */
  F.zTekstu = (tekst, domyslnie = 5) => tekst.split(/\r?\n/).map(x => x.trim()).filter(Boolean).map(x => {
    x = x.replace(/^(\d+[.)]|[-–—•*])\s+/, ''); let m = 0, n = x; const J = '(?:min(?:ut[ay]?|utes?|s)?\\.?|\')';
    const p = [new RegExp('^\\(?(\\d{1,3})\\s*' + J + '?\\)?\\s*[-–—:.,]?\\s+(.+)$', 'i'), new RegExp('^(.+?)\\s*[-–—:,(\\[]\\s*(\\d{1,3})\\s*' + J + '?\\s*[)\\]]?$', 'i'), new RegExp('^(.+?)\\s+(\\d{1,3})\\s*' + J + '$', 'i')]; let q; if ((q = x.match(p[0]))) { m = +q[1]; n = q[2]; } else if ((q = x.match(p[1])) || (q = x.match(p[2]))) { m = +q[2]; n = q[1]; }
    return { name: n.trim().slice(0, 80), min: Math.max(1, Math.min(180, m || domyslnie)) }; }).filter(x => x.name).slice(0, 30);
  const RODZ = [['doswiadczenie', /do[sś]wiadcz|eksperym|experiment|laborat/i], ['pary', /par(ach|y|ami)|pairs/i], ['grupy', /grup|group|zesp/i], ['film', /film|video|wideo/i], ['bilet', /bilet|exit/i], ['dyskusja', /dysku|debat|rozmow|discuss|talk/i], ['cwiczenia', /[cć]wicz|zadani|exercise|task|practice/i], ['cisza', /samodziel|cich|quiet|silent|own work/i], ['sprawdzenie', /sprawdz|kartk|quiz|test|check/i], ['przerwa', /przerw|break|ruch/i], ['podsumowanie', /podsum|summar|wnios/i], ['wyklad', /wyk[lł]ad|wyja[sś]n|wprowadz|temat|explain|intro/i], ['start', /rozgrz|start|warm|powit|obecno/i]]; F.rodzaj = n => (RODZ.find(([, r]) => r.test(n)) || ['cwiczenia'])[0];
  F.zegar = ms => { const u = ms < 0, s = u ? Math.floor(-ms / 1000) : Math.ceil(ms / 1000); return (u && s ? '+' : '') + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  if (typeof module !== 'undefined' && module.exports) module.exports = F; else g.LF = F;
})(typeof window !== 'undefined' ? window : globalThis);
