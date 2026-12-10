const navbar = document.getElementById('ctvNavbar');
const flyout = document.getElementById('navFlyout');
const navProfile = document.getElementById('navProfile');
const navItemEls = Array.from(document.querySelectorAll('.ctv-nav-item'));
const flyoutItemEls = Array.from(document.querySelectorAll('.ctv-flyout-item'));
let flyoutOpen = false, navFocusZone = 'content', navFocusIdx = -1, flyoutFocusIdx = 0;

function updateNavUI() {
  const shouldExpand = (navFocusZone === 'nav' && navFocusIdx === -1) || flyoutOpen;
  navbar.classList.toggle('expanded', shouldExpand);
  navbar.classList.toggle('flyout-open', flyoutOpen);
  flyout.classList.toggle('visible', flyoutOpen);
  navProfile.classList.remove('focused');
  navItemEls.forEach(item => item.classList.remove('focused'));
  flyoutItemEls.forEach(item => item.classList.remove('focused'));
  if (navFocusZone === 'nav') {
    if (navFocusIdx === -1) navProfile.classList.add('focused');
    else if (navFocusIdx >= 0 && navFocusIdx < navItemEls.length) navItemEls[navFocusIdx].classList.add('focused');
  } else if (navFocusZone === 'flyout') {
    if (flyoutFocusIdx >= 0 && flyoutFocusIdx < flyoutItemEls.length) flyoutItemEls[flyoutFocusIdx].classList.add('focused');
  }
}
function enterCtvNav() {
  navFocusZone = 'nav';
  const activeIdx = navItemEls.findIndex(i => i.classList.contains('active'));
  navFocusIdx = activeIdx >= 0 ? activeIdx : 0;
  updateNavUI();
}
function exitCtvNav() { flyoutOpen = false; navFocusZone = 'content'; navFocusIdx = -1; flyoutFocusIdx = 0; updateNavUI(); }
function selectCtvNavItem() {
  if (navFocusIdx === -1) { flyoutOpen = true; navFocusZone = 'flyout'; flyoutFocusIdx = 0; updateNavUI(); }
  else if (navFocusIdx >= 0 && navFocusIdx < navItemEls.length) {
    navItemEls.forEach(i => i.classList.remove('active'));
    navItemEls[navFocusIdx].classList.add('active');
    const pageId = navItemEls[navFocusIdx].getAttribute('data-page');
    if (typeof navigateToPage === 'function') navigateToPage(pageId);
    exitCtvNav();
  }
}
function handleNavKeydown(e) {
  const key = e.key;
  if (navFocusZone === 'content') { if (key === 'ArrowLeft') { e.preventDefault(); enterCtvNav(); return true; } return false; }
  if (navFocusZone === 'nav') {
    switch (key) {
      case 'ArrowUp': e.preventDefault(); navFocusIdx = Math.max(-1, navFocusIdx - 1); updateNavUI(); return true;
      case 'ArrowDown': e.preventDefault(); navFocusIdx = Math.min(navItemEls.length - 1, navFocusIdx + 1); updateNavUI(); return true;
      case 'ArrowRight': case 'Escape': e.preventDefault(); exitCtvNav(); return true;
      case 'ArrowLeft': e.preventDefault(); if (navFocusIdx === -1) { flyoutOpen = true; navFocusZone = 'flyout'; flyoutFocusIdx = 0; updateNavUI(); } return true;
      case 'Enter': case ' ': e.preventDefault(); selectCtvNavItem(); return true;
    } return true;
  }
  if (navFocusZone === 'flyout') {
    switch (key) {
      case 'ArrowUp': e.preventDefault(); flyoutFocusIdx = Math.max(0, flyoutFocusIdx - 1); updateNavUI(); return true;
      case 'ArrowDown': e.preventDefault(); flyoutFocusIdx = Math.min(flyoutItemEls.length - 1, flyoutFocusIdx + 1); updateNavUI(); return true;
      case 'ArrowRight': case 'Escape': e.preventDefault(); flyoutOpen = false; navFocusZone = 'nav'; navFocusIdx = -1; updateNavUI(); return true;
      case 'Enter': case ' ': e.preventDefault(); flyoutItemEls.forEach(i => i.classList.remove('selected')); if (flyoutFocusIdx < 3) flyoutItemEls[flyoutFocusIdx].classList.add('selected'); return true;
    } return true;
  }
  return false;
}
document.addEventListener('keydown', (e) => { if (handleNavKeydown(e)) return; });
updateNavUI();
