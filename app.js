document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {

/* --- Partager l'invitation --- */
var shareBtn = document.getElementById('share');
if (shareBtn) {
shareBtn.addEventListener('click', function () {
var t = 'Invitation – Grande Croisade d’Évangélisation, de Miracles et de Guérisons, du 22 au 26 décembre 2026 à Avotrou (Cotonou), chaque soir dès 17H. Position exacte : https://www.google.com/maps/search/?api=1&query=6.388400,2.471116';
try {
if (navigator.share) { navigator.share({ title: document.title, text: t, url: location.href }).catch(function () { }); return; }
} catch (e) { }
window.open('https://wa.me/?text=' + encodeURIComponent(t + ' ' + location.href), '_blank');
});
}

/* --- Compte à rebours --- */
(function () {
var H = 36e5, D = [0, 1, 2, 3, 4].map(function (n) { return Date.UTC(2026, 11, 22 + n, 16) });
var g = document.getElementById('cdg'), t = document.getElementById('cdt'), n = document.getElementById('cdn');
var dayEls = document.querySelectorAll('.days .day');
function z(v) { return v < 10 ? '0' + v : '' + v }
function markDay(i) { for (var x = 0; x < dayEls.length; x++) dayEls[x].classList.toggle('on', x === i) }
function set(id, v) { v = '' + v; var el = document.getElementById(id); if (el.textContent === v) return; el.textContent = v; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick') }
function tick() {
var now = Date.now(), tg = 0, k;
g.hidden = false;
for (k = 0; k < 5; k++) {
if (now < D[k]) { tg = D[k]; break }
if (now < D[k] + 7 * H) { g.hidden = true; markDay(k); t.textContent = 'Jour ' + (k + 1) + ' sur 5'; n.textContent = 'La croisade se tient ce soir, à partir de 17H00.'; return }
}
if (!tg) { g.hidden = true; markDay(-1); t.textContent = 'La croisade est terminée'; n.textContent = 'Merci à tous pour votre présence.'; return }
markDay(-1);
t.textContent = k === 0 ? 'Début de la croisade dans' : 'Prochaine soirée (jour ' + (k + 1) + ' sur 5) dans';
n.textContent = 'Chaque soir à 17H00, heure de Cotonou.';
var s = Math.floor((tg - now) / 1000);
set('cdd', Math.floor(s / 86400)); set('cdh', z(Math.floor(s % 86400 / 3600))); set('cdm', z(Math.floor(s % 3600 / 60))); set('cds', z(s % 60));
}
tick(); setInterval(tick, 1000);
})();

/* --- Animations : apparition, tilt 3D, onde au clic, lumières flottantes --- */
(function () {
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;

/* Apparition au défilement */
var list = [].slice.call(document.querySelectorAll('.body > *, .people > .p, .days > .day'));
list.forEach(function (el) { el.classList.add('reveal') });
if (reduce || !('IntersectionObserver' in window)) {
list.forEach(function (el) { el.classList.add('in') });
} else {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) {
if (!en.isIntersecting) return;
var el = en.target, sibs = el.parentNode.children, n = 0, j;
for (j = 0; j < sibs.length; j++) { if (sibs[j] === el) break; if (sibs[j].classList.contains('reveal')) n++ }
el.style.transitionDelay = Math.min(n, 6) * 70 + 'ms';
el.classList.add('in');
io.unobserve(el);
});
}, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
list.forEach(function (el) { io.observe(el) });
}

/* Apparition des textes d'accueil au chargement */
(function () {
var top = document.querySelector('.top');
if (!top) return;
function go() { top.classList.add('in') }
if (reduce) { go(); return }
requestAnimationFrame(function () { requestAnimationFrame(go) });
})();

/* Tilt 3D (souris uniquement) */
if (fine && !reduce) {
[].forEach.call(document.querySelectorAll('.p, .theme, .logo'), function (el) {
var max = el.classList.contains('logo') ? 16 : 9;
el.style.willChange = 'transform';
el.addEventListener('pointermove', function (e) {
if (e.pointerType && e.pointerType !== 'mouse') return;
var r = el.getBoundingClientRect();
var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
el.style.transition = 'transform .09s linear';
el.style.transform = 'perspective(760px) rotateX(' + (-py * max) + 'deg) rotateY(' + (px * max) + 'deg) translateY(-3px)';
});
el.addEventListener('pointerleave', function () {
el.style.transition = 'transform .55s cubic-bezier(.22,.61,.36,1)';
el.style.transform = '';
});
});
}

/* Micro-interaction : onde au clic */
[].forEach.call(document.querySelectorAll('.btn'), function (btn) {
btn.addEventListener('pointerdown', function (e) {
if (reduce) return;
var r = btn.getBoundingClientRect(), d = Math.max(r.width, r.height);
var s = document.createElement('span');
s.className = 'ripple';
s.style.width = s.style.height = d + 'px';
s.style.left = (e.clientX - r.left - d / 2) + 'px';
s.style.top = (e.clientY - r.top - d / 2) + 'px';
btn.appendChild(s);
setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s) }, 650);
});
});

/* Lumières flottantes : 22 grains dorés qui montent doucement */
(function () {
var layer = document.getElementById('lumieres');
if (!layer || reduce) return;
for (var i = 0; i < 22; i++) {
var sz = 2 + Math.random() * 5, dur = 14 + Math.random() * 18;
var el = document.createElement('span');
el.className = 'grain';
el.style.left = (Math.random() * 100) + 'vw';
el.style.width = sz.toFixed(1) + 'px';
el.style.height = sz.toFixed(1) + 'px';
el.style.animationDuration = dur.toFixed(1) + 's';
el.style.animationDelay = (-Math.random() * dur).toFixed(1) + 's';
el.style.setProperty('--dx', (Math.random() * 120 - 60).toFixed(0) + 'px');
layer.appendChild(el);
}
})();
})();

});
