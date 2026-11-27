// 시안 E: 분야 버튼으로 작업을 걸러 보기 (지원 브라우저에선 자리 이동이 부드럽게)
(() => {
  const buttons = [...document.querySelectorAll('.filters button')];
  const tiles = [...document.querySelectorAll('.tile')];
  const status = document.querySelector('.status');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const apply = (key) => {
    let shown = 0;
    tiles.forEach((tile) => {
      const on = key === 'all' || tile.dataset.cats.split(' ').includes(key);
      tile.hidden = !on;
      if (on) shown += 1;
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
    status.textContent = key === 'all' ? `Showing all ${tiles.length} works` : `Showing ${shown} of ${tiles.length} works`;
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    const run = () => apply(b.dataset.filter);
    if (document.startViewTransition && !reduce) document.startViewTransition(run);
    else run();
  }));
})();
