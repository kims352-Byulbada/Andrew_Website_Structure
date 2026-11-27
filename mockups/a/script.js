// 시안 A: 이름 인쇄 모션, 빨강판 어긋남, 작업 목록 미리보기
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. 글꼴이 준비되면 이름을 '인쇄'함 (1.2초 넘으면 그냥 시작)
  const start = () => requestAnimationFrame(() => root.classList.add('is-ready'));
  if (reduce || !document.fonts) start();
  else Promise.race([document.fonts.load('820 100px Archivo'), new Promise((r) => setTimeout(r, 1200))]).then(start);

  // 2. 마우스를 움직이면 빨강판이 몇 픽셀 어긋남 (종이가 밀린 것처럼)
  const riso = document.querySelector('.riso');
  if (riso && !reduce && matchMedia('(pointer: fine)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      riso.style.setProperty('--dx', x.toFixed(2) + 'px');
      riso.style.setProperty('--dy', y.toFixed(2) + 'px');
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    addEventListener('pointermove', (e) => {
      tx = (e.clientX / innerWidth - 0.5) * 8;
      ty = (e.clientY / innerHeight - 0.5) * 5;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
  }

  // 3. 작업 목록: 마우스나 키보드 포커스가 닿은 작업을 옆 액자에 보여줌
  const frame = document.querySelector('.peek img');
  const rows = document.querySelectorAll('[data-peek]');
  if (frame && rows.length) {
    const show = (row) => { if (frame.getAttribute('src') !== row.dataset.peek) frame.src = row.dataset.peek; };
    rows.forEach((row) => {
      row.addEventListener('pointerenter', () => show(row));
      row.addEventListener('focus', () => show(row));
    });
    const preload = () => rows.forEach((row) => { new Image().src = row.dataset.peek; });
    'requestIdleCallback' in window ? requestIdleCallback(preload) : setTimeout(preload, 1500);
  }
})();
