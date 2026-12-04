const tabs = document.querySelector('.dataset-tabs');
const panel = document.querySelector('#result-panel');
const track = document.querySelector('.carousel-track');
const results = window.RESULTS;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, busy = false;
function slide(index) {
  const item = results[index];
  const figure = document.createElement('figure'); figure.className = 'paper-slide';
  const link = document.createElement('a'); link.href = item.image; link.target = '_blank'; link.rel = 'noopener';
  link.setAttribute('aria-label', `Open original ${item.name} table`);
  const image = document.createElement('img'); image.src = item.image; image.alt = item.alt;
  link.append(image); figure.append(link); return figure;
}
function sync() {
  [...tabs.children].forEach((button, i) => {
    button.setAttribute('aria-selected', String(i === current)); button.tabIndex = i === current ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `dataset-${current}`);
  document.querySelector('.carousel-status').textContent = `${current + 1} / ${results.length} · ${results[current].name}`;
}
async function showResult(index, direction = 1, focus = false) {
  if (busy || index === current) return;
  busy = true;
  const old = slide(current), next = slide(index);
  // Decode before moving; retain the current slide if decoding fails.
  try { await next.querySelector('img').decode(); } catch { busy = false; return; }
  if (direction > 0) track.replaceChildren(old, next); else track.replaceChildren(next, old);
  const from = direction > 0 ? 'translateX(0%)' : 'translateX(-100%)';
  const to = direction > 0 ? 'translateX(-100%)' : 'translateX(0%)';
  const animation = track.animate([{transform:from},{transform:to}], {
    duration: reducedMotion.matches ? 0 : 460, easing:'cubic-bezier(.22,.61,.36,1)', fill:'forwards'
  });
  await animation.finished;
  animation.cancel(); track.replaceChildren(next); current = index; sync(); busy = false;
  if (focus) tabs.children[current].focus();
}
function move(direction, focus = false) { return showResult((current + direction + results.length) % results.length, direction, focus); }
results.forEach((item,index) => {
  const button = document.createElement('button'); button.type='button'; button.id=`dataset-${index}`;
  button.setAttribute('role','tab'); button.setAttribute('aria-controls','result-panel'); button.textContent=item.name;
  button.addEventListener('click',()=>showResult(index,index>current?1:-1));
  button.addEventListener('keydown',event=>{
    if (event.key==='ArrowRight' || event.key==='ArrowLeft') { event.preventDefault(); move(event.key==='ArrowRight'?1:-1,true); }
    if (event.key==='Home' || event.key==='End') { event.preventDefault(); showResult(event.key==='Home'?0:results.length-1,event.key==='Home'?-1:1,true); }
  }); tabs.append(button);
});
document.querySelector('.previous').addEventListener('click',()=>move(-1));
document.querySelector('.next').addEventListener('click',()=>move(1));
panel.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}});
let touchStart = null;
panel.addEventListener('touchstart',event=>{const t=event.changedTouches[0];touchStart={x:t.clientX,y:t.clientY};},{passive:true});
panel.addEventListener('touchend',event=>{if(!touchStart)return;const t=event.changedTouches[0],dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1);},{passive:true});
track.append(slide(0));sync();
document.querySelector('#copy-citation').addEventListener('click', async () => {
  const text = document.querySelector('#bibtex').textContent;
  try {
    await Promise.race([navigator.clipboard.writeText(text), new Promise((_, reject) => setTimeout(() => reject(new Error('Clipboard unavailable')), 1500))]);
    document.querySelector('#copy-status').textContent = 'BibTeX copied.';
  } catch {
    const range = document.createRange(); range.selectNodeContents(document.querySelector('#bibtex'));
    const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
    document.querySelector('#copy-status').textContent = 'Citation selected. Press Ctrl+C or Command+C to copy.';
  }
});
const video = document.querySelector('#teaser');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.autoplay = true;
  video.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
}
