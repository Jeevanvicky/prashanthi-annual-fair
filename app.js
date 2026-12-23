{
const { useState, useEffect, useRef } = React, html = htm.bind(React.createElement);
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches || !window.gsap || !window.ScrollTrigger;
const START = Date.UTC(2026, 11, 26, 5, 0), END = Date.UTC(2026, 11, 26, 13, 0); // 10:30 a.m. and 6:30 p.m. in India
const MAP = 'https://www.google.com/maps/search/?api=1&query=Prashanthi+Vidyalaya+High+school+Chelur+563124';
const CAL = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('21st Annual Fair, Prashanthi Vidyalaya & High School') + '&dates=20261226T050000Z/20261226T130000Z&location=' + encodeURIComponent('Prashanthi Vidyalaya, Kandukoor Road, Chelur 563124');
const INVITE = 'The Management, Staff and Students of Prashanthi Vidyalaya & High School, Chelur cordially invite you, your family and friends to our 21st Annual Fair.\n\nSaturday, 26 December 2026\n10:30 a.m. to 6:30 p.m. (refreshments from 1:00 p.m. to 3:00 p.m.)\nSchool Campus, Kandukoor Road, Chelur 563124\nChief Guest: Sri. Venkateshappa N., Block Education Officer, Bagepalli\n\nDirections: ' + MAP;
/* EDIT HERE: social links */
const LINKS = [['whatsapp', 'WhatsApp', 'Prashanthi Updates', 'https://whatsapp.com/channel/0029VayfYoiHAdNZojemYk1A'], ['youtube', 'YouTube', 'Prashanti Times', 'https://www.youtube.com/@prashanti205.'], ['instagram', 'Instagram', '@prashanthividyalaya', 'https://www.instagram.com/prashanthividyalaya']];
/* EDIT HERE: office bearers */
const TEAM = [['Sheshunath Babu T. V.', 'President', '99022 93854'], ['Suhas Tantry K.', 'Secretary', '94492 34205'], ['Nagendra Babu S. B.', 'Treasurer', '94489 63064']];
/* EDIT HERE: the story on stage (image in img/, title, sentence, which fair, focus point for phones) */
const SCENES = [
  ['s1', 'Our guests arrive', 'Families, elders and well-wishers take their seats, and the ground fills with conversation.', '17th Annual Fair', '8%'],
  ['s2', 'The hosts step forward', 'Two confident voices greet the gathering, and the celebration finds its rhythm.', '19th Annual Fair', '48%'],
  ['s3', 'Words from the podium', 'A thoughtful address reminds everyone why this day matters.', '17th Annual Fair', '68%'],
  ['s4', 'A student holds the stage', 'One performer, one stage, and an audience that cannot look away.', '17th Annual Fair', '46%'],
  ['s5', 'Dancers in step', 'Weeks of practice become a few minutes of perfect harmony.', '17th Annual Fair', '46%'],
  ['s6', 'A drama unfolds', 'Costume, dialogue and emotion turn young students into storytellers.', '17th Annual Fair', '24%'],
  ['s7', 'A burst of colour', 'Bright costumes and brighter smiles carry the energy to its peak.', '19th Annual Fair', '58%'],
  ['s8', 'The evening glows', 'As daylight fades, the lights come up and the whole stage comes alive.', '17th Annual Fair', '46%']
];
/* EDIT HERE: programme (title, explanation, line icon) */
const ACTS = [
  ['Welcoming the Guest', 'The celebration commences with a ceremonial reception for our distinguished chief guest, offered with warmth and respect.', 'M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 10c-3-2-3-7 0-7s3 5 0 7M13.9 11.4c.9-3.5 5.5-5 6.5-2.2s-3 4.5-6.5 2.2M13.2 13.6c3.6.2 6.4 4.2 4 5.9s-5-2-4-5.9M10.8 13.6c1 3.9-1.6 7.6-4 5.9s.4-5.7 4-5.9M10.1 11.4C6.6 13.7 2.6 12 3.6 9.2s5.6-1.3 6.5 2.2'],
  ['Bharatanatyam', 'One of India’s oldest classical dance traditions graces the stage, telling its stories through rhythm, expression and gesture.', 'M12 3.5a2 2 0 1 0 .01 0M12 8v6M12 9.500L6 11 4 7M12 9.500l5-1.5 1-5M12 14l-5 2 2 5M12 14l5 2-2 5'],
  ['Welcome Speech', 'A formal address greets our dignitaries, parents and well-wishers, and introduces the spirit of the day.', 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6'],
  ['Prayer', 'The gathering unites in a moment of devotion, seeking blessings for our students and for the success of the occasion.', 'M12 19c-3-2-4-5-4-8 0-3 2-5 4-7 2 2 4 4 4 7 0 3-1 6-4 8zM8 11c-2-1-4-1-6-1 0 5 4 9 10 9M16 11c2-1 4-1 6-1 0 5-4 9-10 9'],
  ['Lighting the Lamp', 'The ceremonial lamp is lit as a symbol of knowledge dispelling ignorance, a fitting tribute to our motto, “Let me be light.”', 'M12 3c2 2.5 3 4 3 5.500a3 3 0 0 1-6 0C9 7 10 5.5 12 3zM4 14h16c-1 3.5-4 5-8 5s-7-1.5-8-5zM9 21h6'],
  ['Presidential Address', 'The President reflects upon the school’s journey and shares the aspirations that will guide its future.', 'M5 10h14l-1.5 4h-11zM8 14l1 7h6l1-7M12 10V6M10.5 4.500h3'],
  ['Academic Excellence', 'Students who have distinguished themselves in their studies are honoured before the entire school community.', 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 14v4M8 21h8M9 18h6'],
  ['Performance By Prashanthians', 'Our students take centre stage in a vibrant showcase of talent, creativity and teamwork.', 'M9 18V6l11-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM20 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z'],
  ['Word of Gratitude', 'The programme concludes with heartfelt thanks to everyone whose generosity and effort made the celebration possible.', 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5']
];
const Icon = ({ d, len }) => html`<svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d=${d} pathLength=${len ? 1 : undefined}/></svg>`;
const TOUCH = matchMedia('(pointer:coarse)').matches;
let lenis = null;
const go = id => { const el = document.getElementById(id); if (!el) return; if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 }); else scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: CALM ? 'auto' : 'smooth' }); };

const PETAL = 'M0 -62C9 -70 8 -84 0 -94C-8 -84 -9 -70 0 -62', PETAL2 = 'M0 -40C7 -46 6 -56 0 -62C-6 -56 -7 -46 0 -40';
const Mandala = ({ n = 24, inner, ...p }) => html`<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" aria-hidden="true" ...${p}>${Array.from({ length: n }, (_, i) => html`<g key=${i} transform=${`rotate(${i * 360 / n})`}><path d=${PETAL} strokeWidth=".7"/><circle cy="-78" r="1.2" fill="currentColor" stroke="none"/>${inner && html`<path d=${PETAL2} strokeWidth=".6"/>`}</g>`)}${inner && html`<circle r="38" strokeWidth=".6"/><circle r="30" strokeWidth=".4"/>`}</svg>`;
/* Quiet background ornament that drifts at its own speed */
const Drift = ({ v, ...p }) => html`<div className="drift" data-v=${v} aria-hidden="true" ...${p}><${Mandala} inner=${true}/></div>`;

const Logo = () => html`<svg className="logo" viewBox="0 0 820 865" role="img" aria-label="Prashanti Vidyalaya, Chelur. Let me be light.">
  <defs><mask id="sweep" maskUnits="userSpaceOnUse" x="0" y="0" width="820" height="865"><circle className="sw" cx="400" cy="367" r="330" fill="none" stroke="#fff" strokeWidth="190" pathLength="1" strokeDasharray="1 1" transform="rotate(115 400 367)"/></mask></defs>
  <g className="l-ring" mask=${CALM ? undefined : 'url(#sweep)'}><path d=${LOGO.ring} fill="#8a2a60"/></g><g className="l-star"><path d=${LOGO.grey} fill="#888073"/></g><g className="l-book"><path d=${LOGO.book} fill="#f6e517"/></g><g className="l-rib"><path d=${LOGO.ribbon} fill="#8a2a60"/></g></svg>`;

const NAV = [['invitation', 'Invitation'], ['programme', 'Programme'], ['story', 'Our story'], ['founders', 'Founders'], ['lamps', '21 lamps'], ['venue', 'Venue'], ['contact', 'Contact']];
function Bar() {
  const [cur, set] = useState(''), [open, setOpen] = useState(false), ref = useRef();
  useEffect(() => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) set(e.target.id === 'campus' ? 'venue' : e.target.id); }), { rootMargin: '-45% 0px -50%' }); ['top', 'campus', ...NAV.map(n => n[0])].forEach(i => io.observe(document.getElementById(i)));
    const away = e => { if (!ref.current.contains(e.target)) setOpen(false); }, esc = e => { if (e.key === 'Escape') setOpen(false); }; addEventListener('pointerdown', away); addEventListener('keydown', esc);
    return () => { io.disconnect(); removeEventListener('pointerdown', away); removeEventListener('keydown', esc); }; }, []);
  const here = (NAV.find(n => n[0] === cur) || [0, 'Annual Fair'])[1];
  return html`<nav className=${'bar' + (open ? ' open' : '')} ref=${ref} aria-label="Sections"><a className="home" href="#top" aria-label="Back to the beginning" onClick=${e => { e.preventDefault(); setOpen(false); lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: CALM ? 'auto' : 'smooth' }); }}><img src="img/logo.svg" alt="" width="34" height="36"/></a>
    <span className="here" aria-hidden="true">${here}</span><button className="burger" id="menu" aria-expanded=${open} aria-controls="links" aria-label=${open ? 'Close the menu' : 'Open the menu'} onClick=${() => setOpen(!open)}><i></i><i></i></button>
    <div className="links" id="links">${NAV.map(([i, t]) => html`<a key=${i} href=${'#' + i} aria-current=${cur === i ? 'true' : undefined} onClick=${e => { e.preventDefault(); setOpen(false); go(i); }}>${t}</a>`)}</div><i className="read" aria-hidden="true"></i></nav>`;
}

function Countdown() {
  const [now, set] = useState(Date.now()); useEffect(() => { const i = setInterval(() => set(Date.now()), 1000); return () => clearInterval(i); }, []);
  if (now >= END) return html`<p className="when">Thank you for celebrating with us.</p>`;
  if (now >= START) return html`<p className="when">The fair is on now. Please join us.</p>`;
  const s = Math.floor((START - now) / 1000), p = [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'minutes'], [s % 60, 'seconds']];
  return html`<div className="count" role="timer" aria-label=${p[0][0] + ' days ' + p[1][0] + ' hours to go'}>${p.map(([v, l]) => html`<div className="in" key=${l}><b>${String(v).padStart(2, '0')}</b><small>${l}</small></div>`)}</div>`;
}


const Chars = ({ t }) => html`<span aria-hidden="true">${t.split(' ').map((w, i) => html`<span className="wd" key=${i}>${[...w].map((c, k) => html`<i key=${k}>${c}</i>`)}</span>`)}</span>`;
const Landing = () => html`<header className="land" id="top"><div className="stage">
  <${Mandala} className="m0" n=${36}/><div className="flood"></div><${Mandala} className="m1" inner=${true}/>
  <div className="disc"><i className="sh"></i><${Logo}/></div>
  <div className="start"><button className="btn open" id="open" onClick=${() => { const el = document.getElementById('top'), y = el.offsetHeight - innerHeight; lenis ? lenis.scrollTo(y, { duration: 2.4, easing: t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2 }) : scrollTo({ top: y, behavior: CALM ? 'auto' : 'smooth' }); }}>Open the invitation</button><p className="guide">${TOUCH ? "Swipe up to begin" : "Scroll down to begin"}</p><span className=${"cue" + (TOUCH ? " rise" : "")} aria-hidden="true"><i></i><i></i></span></div>
  <p className="more" aria-hidden="true">${TOUCH ? "Swipe up to continue" : "Scroll down to continue"}<i></i></p>
  <div className="name"><p className="trust ln">Pavan Educational Trust ®</p><p className="school" aria-label="Prashanthi Vidyalaya & High School"><${Chars} t="Prashanthi Vidyalaya & High School"/></p>
    <h1 aria-label="21st Annual Fair"><span className="wd2"><b>21<sup>st</sup></b></span> <span className="wd2"><b>Annual Fair</b></span></h1>
    <p className="when ln">Saturday, 26 December 2026<br/>10:30 a.m. to 6:30 p.m.</p><div className="ln"><${Countdown}/></div></div></div></header>`;

const TEXT = 'The Management, Staff and Students cordially request the pleasure of your company, together with your family and friends, as we celebrate our 21st Annual Fair.';
const Invitation = () => html`<section className="inv" id="invitation"><${Drift} v="26" style=${{ width: 520, right: -240, top: '4%' }}/><div className="w"><p className="say" aria-label=${TEXT}>${TEXT.split(' ').map((w, i) => html`<span key=${i} aria-hidden="true">${w} </span>`)}</p>
  <div className="chief up rv"><p>Chief guest</p><h2>Sri. Venkateshappa N.</h2><p>Block Education Officer, Bagepalli</p></div></div></section>`;

const Programme = () => html`<section className="prog" id="programme"><${Drift} v="-30" style=${{ width: 460, left: -250, top: '9%' }}/><div className="w"><div className="head rv"><h2>The order of the day</h2><p className="lead">Nine events, carefully arranged from the ceremonial welcome to the closing word of thanks.</p>
  <div className="day in"><div className="b" role="img" aria-label="The programme runs from 10:30 a.m. to 6:30 p.m., with refreshments from 1:00 p.m. to 3:00 p.m."><span></span></div><div className="h" aria-hidden="true">${[['10:30', 'a.m.', 0], ['1:00', 'p.m.', 31.25], ['3:00', 'p.m.', 56.25], ['6:30', 'p.m.', 100]].map(([t, m, x]) => html`<span key=${t} style=${{ left: x + '%' }}>${t} <em>${m}</em></span>`)}</div><p>Refreshments: 1:00 p.m. to 3:00 p.m.</p></div></div>
  <ol className="deck">${ACTS.map(([t, s, d], i) => html`<li key=${t} style=${{ '--i': i }}><article className=${'card' + (i % 2 ? ' alt' : '')}><div className="tx"><p className="no">Event ${i + 1} of ${ACTS.length}</p><h3>${t}</h3><p>${s}</p></div><div className="pic"><${Icon} d=${d} len=${1}/></div><i className="dim"></i></article></li>`)}</ol></div></section>`;

/* The story on stage: curtains part, scenes change with the scroll, curtains close */
const Story = () => html`<section className="story" id="story" aria-label="The story of our past fairs"><div className="theatre">
  <div className="glow"></div>
  <div className="play"><div className="screen">${SCENES.map(([f, t, , y, x], i) => html`<div className="shot" key=${f} style=${{ zIndex: i }}><img src=${`img/${f}.webp`} alt=${t + ', ' + y} width="1200" height="675" loading=${CALM ? "eager" : "lazy"} decoding="async" style=${{ '--x': x }}/></div>`)}</div>
    <div className="lines">${SCENES.map(([f, t, s, y]) => html`<div className="line" key=${f}><h3>${t}</h3><p>${s}</p><small>${y}</small></div>`)}</div>
    <div className="steps" role="group" aria-label="Scenes">${SCENES.map(([f, t], i) => html`<button key=${f} aria-label=${'Scene ' + (i + 1) + ': ' + t} onClick=${() => window.toScene && toScene(i)}><i></i></button>`)}</div></div>
  <div className="cur l"></div><div className="cur r"></div><div className="val"></div>
  <div className="bill first"><h2>The story of our fair</h2><p>Every year the curtain rises on new talent. Scroll to relive the finest moments of our past celebrations.</p></div>
  <div className="bill last"><h2>The next scene awaits you</h2><p>Join us as the curtain rises on our 21st Annual Fair on Saturday, 26 December 2026.</p></div></div></section>`;

/* 21 lamps that spell 21. Each one warms up slowly, and the room brightens with it. */
const MAPS = ['1110.01', '0001.11', '0001.01', '0110.01', '1000.01', '1111.111'], CELLS = MAPS.flatMap((row, y) => [...row].map((c, x) => [c, x, y]).filter(c => c[0] === '1'));
const ORDER = CELLS.map((c, i) => i).sort((a, b) => CELLS[a][1] - CELLS[b][1] || CELLS[a][2] - CELLS[b][2]); // lit from left to right
function Lamps() {
  const [lit, set] = useState(() => new Set()), [busy, setBusy] = useState(false), sweep = useRef(null), timer = useRef(), n = lit.size, all = n === CELLS.length;
  const put = i => set(s => s.has(i) ? s : new Set(s).add(i));
  const move = e => { if (sweep.current === null) return; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-l]'); if (b) put(+b.dataset.l); };
  useEffect(() => { const up = () => { sweep.current = null; }; addEventListener('pointerup', up); addEventListener('pointercancel', up); return () => { clearInterval(timer.current); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }; }, []);
  const run = (list, act, ms) => { setBusy(true); let k = 0; clearInterval(timer.current); if (CALM) { list.forEach(act); setBusy(false); return; } timer.current = setInterval(() => { if (k < list.length) act(list[k++]); else { clearInterval(timer.current); setBusy(false); } }, ms); };
  const press = () => { if (busy) return; if (all) run([...ORDER].reverse(), i => set(s => { const c = new Set(s); c.delete(i); return c; }), 45); else run(ORDER.filter(i => !lit.has(i)), put, 170); };
  return html`<section className=${'lamps' + (all ? ' all' : '')} id="lamps" style=${{ '--n': n / CELLS.length }}><div className="night"></div><div className="w"><div className="rv"><h2>Light 21 lamps for 21 fairs</h2><p className="lead">Touch each lamp to light it, or slide your finger along a row. Watch the number come to life.</p></div>
    <div className="pad in" onPointerMove=${move} onPointerDown=${e => { sweep.current = 1; if (e.target.hasPointerCapture?.(e.pointerId)) e.target.releasePointerCapture(e.pointerId); }}>${CELLS.map(([, x, y], i) => html`<button key=${i} data-l=${i} aria-pressed=${lit.has(i)} aria-label=${'Lamp ' + (i + 1)} style=${{ gridColumn: x + 1, gridRow: y + 1, '--i': x * 2 + y }} onClick=${() => put(i)}><i className="halo"></i><svg viewBox="0 0 40 40" aria-hidden="true"><g className="f"><g className="fk" style=${{ animationDelay: -(i * .37 % 1.7) + 's' }}><path d="M20 2c5 6 7 10 7 13.500a7 7 0 0 1-14 0c0-3.5 2-7.5 7-13.500z" fill="#f3b656"/><path d="M20 9c2.5 3 3.5 5 3.5 7a3.5 3.5 0 0 1-7 0c0-2 1-4 3.5-7z" fill="#fff6dc"/></g></g><path d="M4 23h32c-2 9-8 13-16 13S6 32 4 23z" fill="#c29035"/><path d="M4 23h32" stroke="#f3b656" strokeWidth="2.5" strokeLinecap="round"/></svg></button>`)}
      ${all && html`<div className="sparks" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => html`<i key=${i} style=${{ left: 4 + (i * 37 % 92) + '%', animationDelay: (i * .23 % 1.9) + 's', '--dx': (i * 29 % 50) - 25 + 'px' }}></i>`)}</div>`}</div>
    <div className="meter" aria-hidden="true"><i></i></div>
    <p className="tally" role="status">${all ? 'All 21 lamps are glowing. We look forward to seeing you on Saturday, 26\u00a0December.' : n ? `${n} of 21 lamps lit` : 'Touch a lamp to begin'}</p>
    <button className=${'btn' + (all ? '' : ' gold')} id="again" aria-disabled=${busy} onClick=${press}>${busy ? 'Please wait' : all ? 'Light them again' : n ? 'Light the rest' : 'Light them all'}</button></div></section>`;
}
const Founders = () => html`<section className="found" id="founders"><${Drift} v="26" style=${{ width: 500, left: -260, top: '8%' }}/><div className="w g"><div className="fw"><i className="aura"></i><div className="frm"><i className="run"></i><div className="mat"><div className="ph"><img src="img/founders.webp" alt="The nine founder trustees of Pavan Educational Trust" width="1500" height="1046" loading=${CALM ? 'eager' : 'lazy'}/></div></div></div></div>
  <div className="tx"><h2>Our Founder Trustees</h2><p className="yr">Pavan Educational Trust ®, 2006</p><p>We remain deeply grateful to our nine founder trustees. The foundation they laid in 2006 continues to support every student who steps on to our stage.</p></div></div></section>`;
const Campus = () => html`<section className="campus" id="campus" aria-label="The school campus"><div className="st"><div className="fr"><div className="ph"><img src="img/school.webp" alt="The main gate of Prashanti Vidyalaya, Chelur" width="1700" height="1410"/></div><div className="tx"><h2>We look forward to welcoming you</h2></div></div></div></section>`;

function Venue() {
  const [msg, set] = useState('Copy invitation text');
  const copy = async () => { let ok = true; try { await navigator.clipboard.writeText(INVITE); } catch (e) { const a = document.createElement('textarea'); a.value = INVITE; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); } set(ok ? 'Copied, ready to paste' : 'Copying is blocked here'); setTimeout(() => set('Copy invitation text'), 3000); };

  return html`<section className="venue" id="venue"><div className="w"><div className="rv"><h2>How to reach us</h2><address>School Campus<br/>Prashanthi Vidyalaya & High School<br/>Kandukoor Road, Chelur 563124<br/>Chikkaballapur District</address>
    <div className="row"><a className="btn gold" href=${MAP} target="_blank" rel="noopener">Get directions</a><a className="btn" href=${CAL} target="_blank" rel="noopener">Add to Google Calendar</a><button className="btn" id="copy" onClick=${copy}>${msg}</button></div></div></div></section>`;
}
const Contact = () => html`<section className="contact" id="contact"><${Drift} v="24" style=${{ width: 480, right: -250, top: '6%' }}/><div className="w"><div className="rv"><h2>For further information</h2></div>
  <div className="letter up rv"><p>On behalf of the entire school, we extend a warm and personal invitation to you and your family. Your presence will honour our students and encourage them to aim higher.</p><p>Should you require any assistance, or wish to know more about the Annual Fair, please feel free to contact our office bearers. They will be delighted to hear from you.</p><p className="sg">With warm regards,<b>The Management</b>Prashanthi Vidyalaya & High School</p></div>
  <ul className="team">${TEAM.map(([n, r, p]) => html`<li className="up rv" key=${n}><p className="r">${r}</p><h3>${n}</h3><a className="btn" href=${'tel:+91' + p.replace(' ', '')} aria-label=${`Call ${n}, ${r}, ${p}`}><${Icon} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2"/>${p}</a></li>`)}</ul>
  <div className="rv soc"><h2>Stay connected with us</h2><ul>${LINKS.map(([k, t, s, u]) => html`<li key=${k}><a href=${u} target="_blank" rel="noopener"><span className="dot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d=${SOCIAL[k]}/></svg></span><b>${t}</b><small>${k === 'instagram' ? html`@prashanthi<wbr/>vidyalaya` : s}</small></a></li>`)}</ul></div></div></section>`;
const Foot = () => html`<footer><div className="fd"><img src="img/logo.svg" alt="Prashanti Vidyalaya, Chelur logo" width="110" height="116" loading="lazy"/></div><p className="m">Let me be light</p><p>Pavan Educational Trust ®</p></footer>`;
const App = () => html`<${Bar}/><main><${Landing}/><${Invitation}/><${Programme}/><${Story}/><${Founders}/><${Lamps}/><${Campus}/><${Venue}/><${Contact}/></main><${Foot}/>`;

/* ---------- Motion: GSAP timelines tied to the scroll position ---------- */
function motion() {
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (window.Lenis && matchMedia('(hover:hover) and (pointer:fine)').matches) { lenis = new Lenis({ lerp: .11 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }

  // 1. The logo assembles itself
  gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => $('.l-ring').removeAttribute('mask') })
    .from('.disc', { scale: .55, opacity: 0, duration: 1 }).fromTo('.sw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, .35)
    .from('.l-star', { scale: 0, rotation: -72, svgOrigin: '400 367', duration: 1.2, ease: 'back.out(1.3)' }, .8).from('.l-book', { scaleX: 0, svgOrigin: '402 377', duration: .8, ease: 'back.out(1.6)' }, 1.5)
    .from('.l-rib', { scaleX: 0, opacity: 0, svgOrigin: '418 740', duration: .9, ease: 'back.out(1.2)' }, 1.6).from('.m0', { opacity: 0, scale: .8, duration: 1.6 }, .5).from('.start', { opacity: 0, y: 20, duration: .8 }, 1.8);

  // 2. Scrolling floods the page with plum and brings in the school's name
  const wide = () => innerHeight < 500 && innerWidth > 600, D = () => $('.disc').offsetWidth, k = () => wide() ? .92 : +getComputedStyle($('.stage')).getPropertyValue('--k'), up = { opacity: 0, y: 24 }, sit = { opacity: 1, y: 0, duration: .1 };
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.land', start: 'top top', end: 'bottom bottom', scrub: .7, invalidateOnRefresh: true, onUpdate: s => document.documentElement.classList.toggle('inside', s.progress > .45) } })
    .fromTo('.start', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 30, duration: .12, immediateRender: false }, 0).fromTo('.flood', { scale: 0 }, { scale: 1, duration: .5, ease: 'power1.in' }, .04)
    .fromTo('.m0', { rotation: 0, opacity: .3 }, { rotation: 50, opacity: 0, duration: .4, immediateRender: false }, 0)
    .fromTo('.disc', { x: 0, y: 0 }, { x: () => wide() ? -innerWidth * .28 : 0, y: () => wide() ? 26 : 84 + D() * k() / 2 + 18 - $('.stage').offsetHeight / 2, scale: k, duration: .42, ease: 'power2.inOut', immediateRender: false }, .2)
    .fromTo('.m1', { opacity: 0, rotation: -40, x: 0, y: 0, scale: 1 }, { opacity: .7, rotation: 20, x: () => wide() ? -innerWidth * .28 : 0, y: () => wide() ? 26 : 84 + D() * k() / 2 + 18 - $('.stage').offsetHeight / 2, scale: k, duration: .42, ease: 'power2.inOut' }, .2)
    .fromTo('.sh', { opacity: 1 }, { opacity: 0, duration: .16 }, .06).fromTo('.name .trust', up, sit, .5).fromTo('.school i', { yPercent: 115 }, { yPercent: 0, stagger: { amount: .14 }, duration: .12, ease: 'power3.out' }, .52)
    .fromTo('.wd2 b', { yPercent: 110 }, { yPercent: 0, stagger: .05, duration: .16, ease: 'power3.out' }, .6).fromTo('.name .when', up, sit, .72).fromTo('.name div.ln', up, sit, .77).fromTo('.more', { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .06 }, .88).to({}, { duration: .13 }, .87);
  // the scene recedes as the next section rises
  gsap.to('.name', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.inv', start: 'top bottom', end: 'top 20%', scrub: true } });

  // 3. Parallax ornaments and the invitation read word by word
  $$('.drift').forEach(d => gsap.fromTo(d, { yPercent: +d.dataset.v, rotation: -d.dataset.v }, { yPercent: -d.dataset.v, rotation: +d.dataset.v, ease: 'none', scrollTrigger: { trigger: d.parentNode, start: 'top bottom', end: 'bottom top', scrub: .6 } }));
  gsap.fromTo('.say span', { opacity: .22 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.say', start: 'top 82%', end: 'bottom 52%', scrub: .4 } });

  // 4. Programme cards stack like a deck; each icon draws itself
  const cards = $$('.deck li');
  cards.forEach((li, i) => {
    gsap.fromTo($('path', li), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: li, start: 'top 72%', toggleActions: 'play none none none' } });
    gsap.from($('.tx', li).children, { y: 34, opacity: 0, stagger: .08, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 78%' } });
  });
  gsap.matchMedia().add('(min-height:501px)', () => { cards.slice(0, -1).forEach((li, i) => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }).to($('.card', li), { scale: .92 + i * .004 }, 0).to($('.dim', li), { opacity: .5 }, 0)); });

  // 5. The theatre: curtains, scene changes, closing bill
  const N = SCENES.length, shots = $$('.shot'), lines = $$('.line'), dots = $$('.steps button'), last = N + .35, tall = { trigger: '.story', start: 'top top', end: 'bottom bottom' };
  const wipe = ['inset(0% 0% 0% 100%)', 'circle(0% at 50% 55%)', 'inset(100% 0% 0% 0%)', 'polygon(50% 0%,50% 0%,50% 100%,50% 100%)', 'inset(0% 100% 0% 0%)', 'circle(0% at 50% 100%)', 'inset(50% 0% 50% 0%)'], full = ['inset(0% 0% 0% 0%)', 'circle(120% at 50% 55%)', 'inset(0% 0% 0% 0%)', 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)', 'inset(0% 0% 0% 0%)', 'circle(150% at 50% 100%)', 'inset(0% 0% 0% 0%)'];
  let seen = -1; const drape = () => innerWidth < 700 ? .035 : Math.max(.06, (1 - Math.min(1240, innerWidth * .9) / innerWidth) + .02);
  const show = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { ...tall, scrub: .5, invalidateOnRefresh: true, onUpdate: s => { const i = Math.max(0, Math.min(N - 1, Math.floor(s.progress * (N + 1.6) - .7))); if (i !== seen) { seen = i; dots.forEach((d, k) => d.setAttribute('aria-current', k === i)); } } } });
  show.fromTo('.bill.first', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, duration: .3 }, .05).fromTo('.cur', { scaleX: 1 }, { scaleX: drape, duration: .85, ease: 'power2.inOut' }, .1).fromTo('.play', { scale: .86, opacity: 0 }, { scale: 1, opacity: 1, duration: .75, ease: 'power2.out' }, .2);
  shots.forEach((s, i) => { const at = i + .75, img = $('img', s);
    if (i) show.fromTo(s, { clipPath: wipe[(i - 1) % 7] }, { clipPath: full[(i - 1) % 7], duration: .5, ease: 'power2.inOut' }, at - .25).fromTo(shots[i - 1], { scale: 1 }, { scale: 1.06, duration: .5 }, at - .25);
    show.fromTo(img, { scale: 1.16, xPercent: i % 2 ? 2.5 : -2.5 }, { scale: 1.03, xPercent: i % 2 ? -1 : 1, duration: 1.3 }, at - .25);
    if (i) show.fromTo(lines[i], { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .2, ease: 'power2.out' }, at + .06);
    if (i < N - 1) show.to(lines[i], { autoAlpha: 0, y: -22, duration: .17, ease: 'power1.in' }, at + .78); });
  show.fromTo('.cur', { scaleX: drape }, { scaleX: 1, duration: .7, ease: 'power2.inOut', immediateRender: false }, last + .2).fromTo('.bill.last', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .25, ease: 'power2.out' }, last + .75).to({}, { duration: .3 }, last + .95);
  window.toScene = i => { const el = $('.story'), y = el.offsetTop + (el.offsetHeight - innerHeight) * ((i + 1.15) / show.duration()); lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' }); };
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); $$('.shot img').forEach(i => { i.loading = 'eager'; i.decode().catch(() => {}); }); } }), { rootMargin: '150% 0px' }).observe($('.story'));
  gsap.fromTo('.read', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

  // 6. The campus photograph opens to fill the screen
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.campus', start: 'top 70%', end: 'bottom bottom', scrub: .4 } }).fromTo('.fr', { clipPath: 'inset(24% 12% 24% 12% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: .75 }, 0).fromTo('.fr img', { scale: 1.3, yPercent: -6 }, { scale: 1, yPercent: 0, duration: 1 }, 0).fromTo('.fr h2', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .25, ease: 'power2.out' }, .68);

  // The founders' portrait: the frame settles, the photograph is unveiled, the words follow
  gsap.timeline({ defaults: { ease: 'expo.out' }, scrollTrigger: { trigger: '.fw', start: 'top 74%' } })
    .fromTo('.fw', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.3 }, 0).fromTo('.fw .ph', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut' }, .15).fromTo('.fw img', { scale: 1.16 }, { scale: 1, duration: 2.1 }, .3)
    .fromTo('.found .tx > *', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, stagger: .14 }, .8);
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) { const f = $('.frm'), rx = gsap.quickTo(f, 'rotationX', { duration: .7, ease: 'power3' }), ry = gsap.quickTo(f, 'rotationY', { duration: .7, ease: 'power3' });
    $('.fw').addEventListener('pointermove', e => { const b = $('.fw').getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - .5) * 5); rx(((e.clientY - b.top) / b.height - .5) * -4); }); $('.fw').addEventListener('pointerleave', () => { rx(0); ry(0); }); }

  // 7. Soft entrances
  $$('.rv').forEach(e => gsap.from(e, { y: 44, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 88%' } }));
  ScrollTrigger.refresh();
}

(async () => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  ReactDOM.flushSync(() => ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`)); window.appReady = true;
  const pic = s => { const i = new Image(); i.src = s; return i.decode(); }, boot = document.getElementById('boot');
  const jobs = [...['40px "Abril Fatface"', '20px Federo', '16px Figtree', '600 16px Figtree'].map(f => document.fonts.load(f)), ...['s1', 's2', 'school'].map(n => pic(`img/${n}.webp`)), pic('img/logo.svg')];
  let done = 0; jobs.forEach(j => j.catch(() => {}).then(() => { done++; }));
  // 21 petals open one by one: they follow the real loading, at a gentle pace
  await new Promise(end => { const t0 = performance.now(); let shown = 0; const step = () => { const t = performance.now() - t0, real = t > 6000 ? 1 : done / jobs.length, want = Math.min(real, CALM ? 1 : t / 1900) * 21; while (shown < Math.floor(want + .001)) bootPetal(shown++); if (shown >= 21) end(); else setTimeout(step, 40); }; step(); });
  await new Promise(r => setTimeout(r, CALM ? 0 : 420)); boot.classList.add('done'); setTimeout(() => boot.remove(), 900);
  if (CALM) document.documentElement.classList.add('still'); else motion();
  if (location.hash.length > 1) go(location.hash.slice(1));
})();
}
