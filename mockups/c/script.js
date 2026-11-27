// 시안 C: 오른쪽에서 보고 있는 작업을 왼쪽 목차에 파란 표시로 따라가게 함
(() => {
  const nav = document.querySelector('.contents');
  if (!nav) return;
  const marker = nav.querySelector('.marker');
  const links = [...nav.querySelectorAll('a')];
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));

  const select = (id) => {
    const link = byId.get(id);
    if (!link) return;
    links.forEach((a) => a.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'true');
    marker.style.setProperty('--y', Math.round(link.offsetTop + link.offsetHeight / 2 - 1) + 'px');
    marker.classList.add('is-on');
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) select(entry.target.id); });
  }, { rootMargin: '-40% 0px -60% 0px' });

  document.querySelectorAll('.entry').forEach((el) => io.observe(el));
})();
