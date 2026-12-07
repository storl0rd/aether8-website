// The hero tagline, one phrase per loop of the 8: Intelligent Systems (top), Infinite Possibilities (bottom).
// Letters decode from 0/1 bits while the 8 assembles, then the orange comet lights each phrase letter by letter
// as it travels through that loop.

type Loop = 'top' | 'bottom';

const TAU = Math.PI * 2;

export function createTagline(top: HTMLElement, bottom: HTMLElement, reduce: boolean) {
  const letters: Record<Loop, HTMLElement[]> = { top: [], bottom: [] };

  // Split each phrase into letter spans, keeping its line break. Lines come from the text nodes, so the
  // no-JS markup ("Intelligent <br />Systems") stays the source of truth.
  for (const [key, el] of [['top', top], ['bottom', bottom]] as const) {
    const lines = [...el.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => (n.textContent ?? '').trim())
      .filter(Boolean);
    el.textContent = '';
    lines.forEach((line, li) => {
      if (li) {
        // The space keeps the words apart where the break is hidden (phones set each phrase on one line).
        el.appendChild(document.createTextNode(' '));
        el.appendChild(document.createElement('br'));
      }
      for (const ch of line) {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        el.appendChild(s);
        letters[key].push(s);
      }
    });
  }

  const glow = (key: Loop, fn: (i: number, n: number) => number) => {
    const arr = letters[key];
    arr.forEach((s, i) => s.style.setProperty('--h', fn(i, arr.length).toFixed(3)));
  };

  return {
    show() {
      top.classList.add('shown');
      bottom.classList.add('shown');
      if (reduce) return;
      // Letters flicker as bits, then settle left to right over about 1.6s.
      const all = [...letters.top, ...letters.bottom];
      const start = performance.now();
      all.forEach((s) => { s.classList.add('bit'); s.dataset.b = Math.random() < 0.5 ? '0' : '1'; });
      const tick = () => {
        const t = performance.now() - start;
        let pending = 0;
        all.forEach((s, i) => {
          if (t > 300 + i * 55) s.classList.remove('bit');
          else {
            pending++;
            if (Math.random() < 0.35) s.dataset.b = Math.random() < 0.5 ? '0' : '1';
          }
        });
        if (pending) setTimeout(tick, 70);
      };
      tick();
    },
    // Map the comet's progress through its loop (0 to 1) onto a soft highlight travelling through that phrase.
    comet(u: number) {
      const upper = Math.cos(u) > 0;
      const p = ((((upper ? u + Math.PI / 2 : u - Math.PI / 2) % TAU) + TAU) % TAU) / Math.PI;
      glow(upper ? 'top' : 'bottom', (i, n) => {
        const c = p * (n + 4) - 2;
        return Math.exp(-((i - c) ** 2) / (2 * 1.8 * 1.8));
      });
      glow(upper ? 'bottom' : 'top', () => 0);
    },
  };
}
