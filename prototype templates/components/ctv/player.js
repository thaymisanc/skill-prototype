(function () {
/* ====== CTV VIDEO PLAYER — DATA-DRIVEN ====== */
const CH = { 'Disney Jr.':'disney', 'ESPN':'espn', 'ESPN2':'espn2', 'FOX':'fox', 'AMC':'amc', 'NBC':'nbc', 'USA':'usa', 'Hallmark':'hallmark', 'Nick Jr.':'nick-jr', 'FS2':'fs2' };
const IMGBASE = 'image assets/';
const MORE_LIVE = [
  { t:'Argentina vs Egypt',  s:'International Friendly • fubo Sports Network', img:'sports/slate (2).png', tag:'live', score:['1',"82'",'0'], p:.72, channel:'fubo Sports Network', meta:"International Friendly • 82'" },
  { t:'Switzerland vs Colombia', s:'International Friendly • FOX Sports 2', img:'sports/slate (3).png', tag:'live', score:['2',"77'",'2'], p:.64, channel:'FS2', meta:"International Friendly • 77'" },
  { t:'Rangers vs Bruins', s:'NHL • ESPN', img:'sports/slate (4).png', tag:'live', score:['3','2nd 12:41','2'], p:.45, channel:'ESPN', meta:'NHL • 2nd Period' },
  { t:'Eagles vs Bears', s:'NFL • FOX', img:'sports/slate (5).png', tag:'rec', score:['14','Q3 05:12','10'], p:.55, channel:'FOX', meta:'NFL • 3rd Quarter', badge:'rec' },
  { t:'Lightning vs Rangers', s:'NHL • ESPN2', img:'sports/slate.png', tag:'time', time:'9:00pm', p:0, channel:'ESPN2', meta:'NHL • Tonight 9:00pm', badge:null },
  { t:'Billions', s:'S7 E3 • Showtime', img:'shows/02.png', tag:'rec', extra:'New', p:.3, channel:'Showtime', meta:'S7 E3 • Drama • TV-MA', badge:'rec' }
];
const CHIPS = ['Recommended','All','Favorites','Trending','4K','Live Sports','Soccer','PPV'];
const CHECK = `<svg width="32" height="32" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#10121a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const $ = id => document.getElementById(id);
const root = $('ctvPlayerRoot'), ctvPlayer = $('ctvPlayer'), stage = $('plxStage'), playerControls = $('playerControls'), playerHint = $('playerHint');
const progressPlayed = $('progressPlayed'), badgeLive = $('badgeLive'), badgeRec = $('badgeRec'), channelLogo = $('channelLogo');
const playerTitle = $('playerTitle'), playerMeta = $('playerMeta'), playerBg = $('playerBg');
const moreTrack = $('moreTrack'), moreChips = $('moreChips');
const pillEls = [...document.querySelectorAll('.ctv-player-pillbtn')];
const iconBtnEls = [...document.querySelectorAll('.ctv-player-icon-btn')];

function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `scale(${s}) translate(-50%, -50%)`;
}
addEventListener('resize', fit); fit();

/* Build the More Live TV cards (same anatomy as CTV home cards) */
function buildMore() {
  moreTrack.innerHTML = MORE_LIVE.map((x, i) => {
    let tags = '';
    if (x.tag === 'live') tags = '<span class="plx-tag live">LIVE</span>';
    else if (x.tag === 'rec') tags = '<span class="plx-tag rec">REC</span>' + (x.extra ? `<span class="plx-tag new">${x.extra}</span>` : '');
    else if (x.tag === 'time') tags = `<span class="plx-tag time">${x.time}</span>`;
    const score = x.score ? `<div class="plx-score"><span>${x.score[0]}</span><span class="plx-clk">${x.score[1]}</span><span>${x.score[2]}</span></div>` : '';
    const prog = x.p ? `<div class="plx-prog"><i style="width:${x.p*100}%"></i></div>` : '';
    return `<div class="plx-card" data-i="${i}"><div class="plx-tw"><div class="plx-thumb" style="background-image:url('${IMGBASE + x.img}')"><div class="plx-tags">${tags}</div>${score}${prog}</div><div class="plx-ring"></div></div><div class="plx-foot"><div class="plx-t">${x.t}</div><div class="plx-s">${x.s}</div></div></div>`;
  }).join('');
  moreChips.innerHTML = CHIPS.map((c, i) => `<div class="plx-chip ${i===0?'on':''}" data-i="${i}">${i===0?CHECK:''}<span>${c}</span></div>`).join('');
}
buildMore();
const moreCardEls = [...document.querySelectorAll('.plx-card')];
const chipEls = [...document.querySelectorAll('.plx-chip')];

let zone = 'pills', pillIdx = 0, iconIdx = 0, moreIdx = 0, chipIdx = 0, lastTop = 'pills';
let controlsVisible = true, hideTimer = null, progressTimer = null, playerIsOpen = false, playerMode = 'live';
let trayOpen = false, currentDuration = 2160, progress = 15, selectedChip = 0;

/* openPlayer(config) — call from any card's Enter handler.
   config = { title, meta, badge:'live'|'rec'|null, channel, mode:'live'|'vod', bgColor, elapsed, duration } */
function openPlayer(config = {}) {
  playerTitle.textContent = config.title || 'Untitled';
  playerMeta.textContent = config.meta || '';
  const key = CH[config.channel];
  channelLogo.innerHTML = config.channel ? (key ? `<img src="${IMGBASE}channels/${key}.png" alt="${config.channel}">` : config.channel) : '';
  playerMode = config.mode || 'live';
  badgeLive.style.display = config.badge === 'live' ? 'flex' : 'none';
  badgeRec.style.display = config.badge === 'rec' ? 'flex' : 'none';
  progressPlayed.className = 'ctv-player-progress-played ' + (playerMode === 'live' ? 'live' : 'vod');
  const live = playerMode === 'live';
  $('btnStartOver').style.display = live ? 'flex' : 'none';
  $('btnGoLive').style.display = live ? 'flex' : 'none';
  currentDuration = config.duration || 2160;
  progress = config.elapsed ? config.elapsed / currentDuration * 100 : (live ? 15 : 0);
  playerBg.style.background = config.bgColor
    ? `linear-gradient(135deg, ${config.bgColor} 0%, #0b0d14 60%)`
    : 'linear-gradient(135deg, #12151f 0%, #0b0d14 55%, #0f1320 100%)';
  zone = 'pills'; pillIdx = 0; iconIdx = 0; controlsVisible = true;
  playerControls.classList.remove('hidden');
  closeMoreTv(); updateProgressDisplay(); updatePlayerFocus();
  root.classList.add('open'); fit(); playerIsOpen = true;
  playerHint.classList.remove('fade-out'); setTimeout(() => playerHint.classList.add('fade-out'), 4000);
  clearInterval(progressTimer);
  progressTimer = setInterval(() => { progress = Math.min(100, progress + 0.08); updateProgressDisplay(); }, 1000);
  resetHideTimer();
}
function closePlayer() { root.classList.remove('open'); playerIsOpen = false; clearInterval(progressTimer); clearTimeout(hideTimer); closeMoreTv(); }

function fmt(sec) { return Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0'); }
function updateProgressDisplay() {
  progressPlayed.style.width = progress + '%';
  const el = $('timeElapsed');
  el.textContent = fmt(progress * currentDuration / 100);
  el.style.left = progress + '%';
  $('timeRemaining').textContent = '-' + fmt((100 - progress) * currentDuration / 100);
}

function openMoreTv() { trayOpen = true; stage.classList.add('plx-tray-open'); }
function closeMoreTv() { trayOpen = false; stage.classList.remove('plx-tray-open'); }

function visiblePills() { return pillEls.filter(e => e.style.display !== 'none'); }
function scrollMore() {
  const x = Math.max(0, moreIdx - 3) * (376 + 32);
  moreTrack.style.transform = `translateX(${-x}px)`;
}
function updatePlayerFocus() {
  [...pillEls, ...iconBtnEls, ...moreCardEls, ...chipEls].forEach(e => e.classList.remove('f', 'focused'));
  const vp = visiblePills();
  if (zone === 'pills' && !vp.length) { zone = 'icons'; iconIdx = 0; }
  if (zone === 'pills') vp[Math.min(pillIdx, vp.length - 1)].classList.add('focused');
  else if (zone === 'icons') iconBtnEls[iconIdx].classList.add('focused');
  else if (zone === 'moretv') moreCardEls[moreIdx].classList.add('f');
  else if (zone === 'chips') chipEls[chipIdx].classList.add('f');
}
function selectChip(i) {
  selectedChip = i;
  chipEls.forEach((c, j) => { c.classList.toggle('on', j === i); c.innerHTML = (j === i ? CHECK : '') + `<span>${CHIPS[j]}</span>`; });
}
function playCard(i) {
  const x = MORE_LIVE[i];
  openPlayer({ title: x.t, meta: x.meta, badge: x.badge === undefined ? 'live' : x.badge, channel: x.channel, mode: 'live', elapsed: Math.max(300, (x.p || .15) * 2160) });
}

function showControls() { controlsVisible = true; playerControls.classList.remove('hidden'); resetHideTimer(); }
function hideControls() { controlsVisible = false; playerControls.classList.add('hidden'); closeMoreTv(); zone = 'pills'; pillIdx = 0; updatePlayerFocus(); }
function resetHideTimer() { clearTimeout(hideTimer); hideTimer = setTimeout(hideControls, 6000); }

window.addEventListener('keydown', e => {
  if (!playerIsOpen) return;
  e.stopImmediatePropagation();
  if (!controlsVisible) { e.preventDefault(); showControls(); return; }
  showControls();
  const vp = visiblePills(), k = e.key;
  if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' ','Escape','Backspace'].includes(k)) e.preventDefault();
  switch (k) {
    case 'Escape': case 'Backspace':
      if (trayOpen) { closeMoreTv(); zone = lastTop; } else closePlayer();
      break;
    case 'ArrowLeft':
      if (zone === 'pills') pillIdx = Math.max(0, pillIdx - 1);
      else if (zone === 'icons') { if (iconIdx === 0 && vp.length) { zone = 'pills'; pillIdx = vp.length - 1; } else iconIdx = Math.max(0, iconIdx - 1); }
      else if (zone === 'moretv') { moreIdx = Math.max(0, moreIdx - 1); scrollMore(); }
      else if (zone === 'chips') chipIdx = Math.max(0, chipIdx - 1);
      break;
    case 'ArrowRight':
      if (zone === 'pills') { if (pillIdx >= vp.length - 1) { zone = 'icons'; iconIdx = 0; } else pillIdx++; }
      else if (zone === 'icons') iconIdx = Math.min(iconBtnEls.length - 1, iconIdx + 1);
      else if (zone === 'moretv') { moreIdx = Math.min(moreCardEls.length - 1, moreIdx + 1); scrollMore(); }
      else if (zone === 'chips') chipIdx = Math.min(chipEls.length - 1, chipIdx + 1);
      break;
    case 'ArrowDown':
      if (zone === 'pills' || zone === 'icons') { lastTop = zone; openMoreTv(); zone = 'moretv'; }
      else if (zone === 'moretv') zone = 'chips';
      break;
    case 'ArrowUp':
      if (zone === 'chips') zone = 'moretv';
      else if (zone === 'moretv') { closeMoreTv(); zone = lastTop; }
      break;
    case 'Enter': case ' ':
      if (zone === 'pills' && vp.length) {
        const a = vp[Math.min(pillIdx, vp.length - 1)].dataset.action;
        progress = a === 'startover' ? 0 : 98; updateProgressDisplay();
      } else if (zone === 'moretv') playCard(moreIdx);
      else if (zone === 'chips') selectChip(chipIdx);
      break;
  }
  updatePlayerFocus();
}, true);

moreCardEls.forEach((c, i) => c.addEventListener('click', () => playCard(i)));
chipEls.forEach((c, i) => c.addEventListener('click', () => selectChip(i)));

window.openPlayer = openPlayer; window.closePlayer = closePlayer; window.isPlayerOpen = () => playerIsOpen;
})();
