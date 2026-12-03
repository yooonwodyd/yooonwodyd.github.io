const chapterLinks = Array.from(document.querySelectorAll('.rail a'));
const chapters = chapterLinks.map(link => document.querySelector(link.hash).closest('article'));

function markChapter() {
  const threshold = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 4;
  let active = -1;
  chapters.forEach((chapter, index) => {
    if (chapter.getBoundingClientRect().top <= threshold) active = index;
  });
  chapterLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

let scheduled = false;
function onPositionChange() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    markChapter();
    scheduled = false;
  });
}

window.addEventListener('scroll', onPositionChange, {passive: true});
window.addEventListener('resize', onPositionChange);
window.addEventListener('pageshow', onPositionChange);
document.fonts.ready.then(onPositionChange);
markChapter();
