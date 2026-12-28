/* Shared by every game: the look (day or night), the language, and French words for the games written in English. */
{
// whose arcade this is: everything personal is in who.js. All the other files are the same in every arcade.
const WHO = self.WHO;
// {bete}: the person's animal (beast in who.js: name, she, face, whole), {Une} {une} before it.
// words that change with the person: {Toi} {toi} her name, {doigt} finger or stick, and the masculine for a man
const f = s => { if (typeof s !== 'string') return s; const c = WHO.call, b = WHO.beast || { name: lang === 'fr' ? 'chat' : 'cat' }; s = s.replace(/\{bete\}/g, b.name).replace(/\{Une\}/g, b.she ? 'Une' : 'Un').replace(/\{une\}/g, b.she ? 'une' : 'un').replace(/\{Toi\}/g, c[0].toUpperCase() + c.slice(1)).replace(/\{toi\}/g, c).replace(/\{doigt\}/g, WHO.touch); return WHO.m ? s.replace(/pognée(?![a-zé])/g, 'pogné').replace(/mal prise/g, 'mal pris').replace(/assise/g, 'assis').replace(/t’es contente/g, 't’es content') : s; };
// the arcades live at the same address, so each one but Jean's keeps its saved games under its own names
if (WHO.store) { const P = Storage.prototype, g = P.getItem, s = P.setItem, r = P.removeItem; P.getItem = function (k) { return g.call(this, WHO.store + k); }; P.setItem = function (k, v) { s.call(this, WHO.store + k, v); }; P.removeItem = function (k) { r.call(this, WHO.store + k); }; }
const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
// the person's own language (who.js) until the button in Réglages changes it. Some games may stay in French (frGames).
const own = WHO.fr ? 'fr' : get('lang-chosen', '') ? (get('dame-lang', '') === 'en' ? 'en' : 'fr') : WHO.lang || 'fr';
const page = location.pathname.split('/').pop().replace('.html', ''), frOnly = id => (WHO.frGames || []).includes(id), lang = frOnly(page) ? 'fr' : own;
try { localStorage.setItem('dame-lang', own); } catch (e) {}
document.documentElement.lang = lang;
document.documentElement.dataset.skin = get('freecell-skin', 'auto');
// the colours: Nord, or the arcade's first teal. The switch is in Réglages; who.js says which one to begin with. Crapette keeps its lake.
const nord = get('colours', WHO.colours || 'nord') !== 'teal';
if (nord && page !== 'crapette') document.write('<link rel="stylesheet" href="nord.css">');
// a colour drawn by a game: the Nord one if nord.css has it (--x- and the colour's number), otherwise the usual one
const hue = c => getComputedStyle(document.documentElement).getPropertyValue('--x-' + c.slice(1).toLowerCase()).trim() || c;
// the same for the little pictures of the front page. Hearts and diamonds stay red
const NORD = {'#ffcc00': '#ebcb8b', '#d0021b': '#bf4d58', '#c4001a': '#bf4d58', '#fffdf6': '#eceff4', '#9c2f2a': '#81a1c1', '#1d5fa8': '#5e81ac', '#6fa8e8': '#81a1c1', '#0f7a45': '#7f9f66', '#2f8478': '#4c566a', '#7dbdb2': '#8fbcbb', '#ff8a7a': '#88c0d0', '#2fa35b': '#8aab70', '#6b7a78': '#6b768a', '#c08a4a': '#b9997a', '#5a3816': '#4c4038', '#2f9185': '#6fa3a2', '#2c5fa3': '#5e81ac', '#c98f12': '#a99a78', '#a3302f': '#8a7a9c', '#2c4f94': '#5a7796', '#8e1530': '#66738c'};
const paint = s => nord ? s.replace(/#[0-9a-f]{6}\b/gi, c => NORD[c.toLowerCase()] || c) : s;
// the hand she plays with: her own to begin with (see WHO), then the switch in Réglages. Every game follows it.
const hand = () => get('hand', WHO.hand) === 'right' ? 'right' : 'left';
document.documentElement.dataset.hand = hand();
// the games stand in the middle of the screen; the hand only decides the side of the buttons (centre: false in who.js would push the games against them). Blockfall always stands against its buttons.
const mid = WHO.centre !== false;
document.documentElement.classList.toggle('is-centred', mid);
addEventListener('kit-hand', () => { document.documentElement.dataset.hand = hand(); dispatchEvent(new Event('resize')); });
// the person's own wallpaper (walls in who.js, made for the day colours): another one every Monday, never in the middle of a game. Crapette keeps its lake.
const monday = () => Math.floor((Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + 3) / 7);
let week = monday(); try { if (parent !== self && parent.KIT) week = parent.KIT.week; } catch (e) {}
const night = matchMedia('(prefers-color-scheme:dark)');
function wall() {
  const D = document.documentElement, W = WHO.walls, s = D.dataset.skin, on = !!W && !nord && page !== 'crapette' && !(s === 'night' || (s === 'auto' && night.matches));
  D.classList.toggle('walled', on); if (on) { const [f, px] = W[week % W.length]; D.style.setProperty('--wall', `url(${f}) 0 0/${px}px ${px}px`); }
}
if (WHO.walls) { wall(); night.addEventListener('change', wall); new MutationObserver(wall).observe(document.documentElement, { attributes: true, attributeFilter: ['data-skin'] }); }
const loaded = Date.now();
// a game says it is won (1) or lost (0); a finished game that is only being shown again says nothing
const fin = won => { if (Date.now() - loaded < 1500) return; try { parent !== self && parent.PAT?.fin?.(!!won); } catch (e) {} };
// inside the arcade, the buttons marked data-rail are shown by the arcade itself, beside the game: the game hides its own
const railed = (() => { try { return parent !== self && !!parent.RAIL; } catch (e) { return false; } })();
if (railed) document.documentElement.classList.add('railed');

const FR = {
  'Undo': 'Annule', '\u21B6 Undo': 'Annule', 'Hint': 'Aide-moi', 'Restart': 'Recommence', 'New deal': 'Brasse les cartes', 'New game': 'Recommence',
  'No moves left': 'T’es pognée', 'Close': 'Ferme', 'Cancel': 'Laisse faire', 'Deal': 'Donne', 'Solved': 'Réussi !', 'Deal number': 'Numéro de la donne',
  'There is nothing more to move in this game. Undo a few moves and try another way, or start a new deal.': 'Y a pus rien à bouger. Annule quelques coups pis essaye autrement, ou brasse les cartes.',
  'The classic numbered deals, 1 to 1,000,000.': 'Les donnes classiques, de 1 à 1 000 000.',
  'Fill': 'Noircis', 'Cross': 'Fais un X', 'Puzzles': 'Choisis une grille', 'Next puzzle': 'La suivante', 'Solved!': 'Réussi !', 'Random shapes': 'Formes au hasard', 'Random': 'Au hasard', 'New random': 'Une autre au hasard', 'Mixed': 'Mélangées', 'Symmetric only': 'Symétriques', 'Asymmetric only': 'Asymétriques',
  'Tap a square to mark it, or drag to mark a line.': 'Pèse sur une case pour la marquer.',
  'Easy': 'Facile', 'Medium': 'Moyen', 'Hard': 'Difficile', 'Time': 'Temps', 'Dig': 'Creuse', 'Flag': 'Drapeau', 'Mine struck': 'Une mine !',
  'Tap to dig, hold to flag. Tap a number to clear around it once its mines are flagged.': 'Pèse pour creuser, garde ton {doigt} sur la case pour un drapeau.',
  'Tap to flag, hold to dig. Tap a number to clear around it once its mines are flagged.': 'Pèse pour un drapeau.',
  'Score': 'Points', 'Lines': 'Lignes', 'Level': 'Niveau', 'Next': 'Suivante', 'Best': 'Record', 'Drop': 'Drop', 'Reset': 'Recommence', 'Pause': 'Pause', 'Resume': 'Continue',
  'Start': 'Commence', 'Start over': 'Recommence', 'Start over?': 'Tu recommences ?', 'No, keep playing': 'Non, je continue', 'Yes, start over': 'Oui, efface', 'Keep playing': 'Continue', 'Paused': 'Pause', 'Stacked out': 'C’est plein !', 'Play again': 'Rejoue',
  'On the board: tap to rotate, drag to move, throw down to drop. A hard throw slams it home.': 'Sur le jeu : un p’tit coup pour tourner, glisse pour déplacer.',
  'Join the tiles, reach 2048.': 'Colle les tuiles, rends-toi à 2048.', 'You made 2048!': 'T’as fait 2048 !', 'Keep going': 'Continue',
  'Keep going for a bigger tile, or start fresh.': 'Continue pour une plus grosse tuile, ou recommence.', 'Undo a move or start a new game.': 'Annule un coup ou recommence.', 'Start a new game.': 'Recommence.',
  'Heart': 'Cœur', 'Smile': 'Sourire', 'House': 'Maison', 'Sailboat': 'Voilier', 'Mushroom': 'Champignon', 'Fish': 'Poisson', 'Pine tree': 'Sapin', 'Teacup': 'Tasse', 'Anchor': 'Ancre', 'Owl': 'Hibou', 'Cat': 'Chat', 'Umbrella': 'Parapluie', 'Music note': 'Note de musique', 'Apple': 'Pomme', 'Sitting cat': 'Chat assis', 'Rocket': 'Fusée', 'Teapot': 'Théière', 'Lighthouse': 'Phare', 'Whale': 'Baleine', 'Castle': 'Château'
};
const RULES = [
  [/^Deal ([\d,.\s]+)$/, 'Donne $1'], [/^(\d+) moves? · (.*)$/, (m, n, r) => `${n} coup${n > 1 ? 's' : ''} · ${r}`], [/^Deal ([\d,.\s]+) in (\d+) moves and (.*)\.$/, 'Donne $1 en $2 coups pis $3.'],
  [/^(\d+) of (\d+) solved(?:, (\d+) random)?$/, (m, a, b, c) => `${a} sur ${b}${c ? `, ${c} au hasard` : ''}`], [/^(.+) · (\d+) by (\d+)$/, (m, n, a, b) => `${tr(n)} · ${a} sur ${b}`], [/^(\d+) by (\d+)$/, '$1 sur $2'], [/^Puzzle (\d+)$/, 'Grille $1'], [/^Random (\d+) by \1$/, 'Au hasard'],
  [/^Chart (.*) · best (.*)$/, 'Grille $1 · record $2'], [/^Chart (.*)$/, 'Grille $1'], [/^Swept in (.*)$/, 'Réussi en $1'],
  [/^Your score of (\d+) will be lost\.$/, 'Tes $1 points vont être effacés.'], [/^Score (\d+) · best (\d+)$/, '$1 points · record $2'], [/^Score (\d+) · level (\d+)$/, '$1 points · niveau $2'], [/^Score (\d+)$/, '$1 points'],
  [/^Fill a row to clear it\. The stack must not reach the top\.(?: Best (\d+)\.)?$/, (m, b) => 'Remplis une rangée pour l’effacer. Faut pas que la pile touche en haut.' + (b ? ` Record ${b}.` : '')],
  [/^Swipe on the board.*$/, 'Glisse sur le jeu. Deux chiffres pareils se collent quand y se touchent. Ta partie est gardée si tu t’en vas.']
];
function tr(s) {
  const t = s.trim(); if (!t) return s;
  let o = FR[t];
  if (o == null) for (const [r, x] of RULES) if (r.test(t)) { o = t.replace(r, x); break; }
  return o == null ? s : s.replace(t, () => f(o));
}
if (lang === 'fr' && document.documentElement.dataset.words !== 'own') {
  const done = new WeakMap();
  const node = n => { if (n.nodeType === 3) { if (done.get(n) === n.data || /^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) return; const v = tr(n.data); if (v !== n.data) n.data = v; done.set(n, n.data); } else if (n.childNodes) n.childNodes.forEach(node); };
  new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(node); })).observe(document, { childList: true, subtree: true, characterData: true });
}
// ---------- easy touch: for a hand that shakes. A press counts for the button it began on, even if the finger or pointer slides;
// a double bounce counts once; and starting over always asks first. ----------
const easy = get('easy-touch', WHO.easy === false ? '0' : '1') === '1', H = document.documentElement;
const $ = q => document.querySelector(q), t = q => ($(q)?.textContent || '').trim();
// starting over always asks first
const loses = b => {
  if (b.hasAttribute('data-ask')) return true;
  if (H.matches('.g-freecell')) return b.id === 'newg' && /^[1-9]/.test(t('#stats')) && !$('.dlg.on');
  if (H.matches('.g-solitaire')) return b.id === 'newg' && /^[1-9]/.test(t('#stats')) && !$('.dlg.on');
  if (H.matches('.g-2048')) return b.id === 'new' && t('#score') !== '0' && !$('#ov.on');
  if (H.matches('.g-minesweeper')) return (b.id === 'new' || b.closest('.levels')) && t('#time') !== '0' && !t('#status');
  if (H.matches('.g-nonograms')) return b.id === 'reset' && !!$('.k.f,.k.x') && !$('.grid.won');
};
const go = b => {
  if (!loses(b)) return b.click();
  if ($('.k-ask')) return;
  const a = document.createElement('div'); a.className = 'k-ask';
  a.innerHTML = lang === 'fr' ? '<div><h2>Tu recommences ?</h2><p>Ta partie va être effacée.</p><button>Non, je continue</button><button>Oui, efface</button></div>' : '<div><h2>Start over?</h2><p>The game in progress will be lost.</p><button>No, keep playing</button><button>Yes, start over</button></div>';
  const [no, yes] = a.querySelectorAll('button'); no.onclick = () => a.remove(); yes.onclick = () => { a.remove(); b.click(); }; document.body.append(a);
};
// the arcade's own pages (menu, rail, Réglages) always forgive a sliding press, so the switch can always be turned back on
const shell = !/(^| )g-/.test(H.className);
if (easy) H.classList.add('easy');
if (easy || shell) {
  const SKIP = '.c,#addp,[data-act]', SLIP = 110;
  let d = null, last = 0, sup = 0, lastB = null;
  document.addEventListener('pointerdown', e => { const b = e.target.closest?.('button'); if (b && !b.disabled && !b.matches(SKIP)) d = { b, x: e.clientX, y: e.clientY, id: e.pointerId }; }, true);
  document.addEventListener('pointerup', e => {
    if (!d || e.pointerId !== d.id) return; const p = d; d = null;
    if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > SLIP || !p.b.isConnected || p.b.disabled) return;
    const now = Date.now(), play = p.b.matches('.act') && lastB?.matches('.act');   // the buttons of a game that moves (Blockfall): one after the other as fast as she likes
    const bounce = play ? p.b === lastB && now - last < (easy ? 200 : 50) : now - last < 350; sup = now; if (bounce) return; last = now; lastB = p.b; go(p.b);
  }, true);
  document.addEventListener('pointercancel', e => { if (d && e.pointerId === d.id) d = null; }, true);
  document.addEventListener('click', e => { if (e.isTrusted && e.detail && Date.now() - sup < 700 && !e.target.closest?.(SKIP)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
}
// a press that closed one of the arcade's boxes (Règles, Pat) must not fall through onto the game underneath
if (railed) { let lastP = 0; const mark = () => { lastP = Date.now(); }; document.addEventListener('pointerdown', mark, true); document.addEventListener('pointerup', mark, true);
  document.addEventListener('click', e => { if (e.isTrusted && e.detail && e.target.nodeName !== 'INPUT' && Date.now() - lastP > 700) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); }
// Pat says something in his place beside the game. With a key, he says it only once on this device.
const pat = (text, key) => { try { return !!parent.PAT && parent.PAT.say(f(text), key); } catch (e) { return false; } };
const name = () => get('player-name', '').replace(/[<>&"]/g, '').trim().slice(0, 14);   // the player's name, chosen in the arcade's bar
window.KIT = { who: WHO, f, fin, hue, paint, nord, mid, get week() { return week; }, monday, newWeek() { week = monday(); if (WHO.walls) wall(); }, frOnly, lang, get, easy, name, railed, pat, press: go, get hand() { return hand(); } };
}
