// 시안 B: 화면 가운데를 지나는 방에 맞춰 벽 색을 바꾸고, 안내도에 현재 위치를 표시
(() => {
  const body = document.body;
  const links = [...document.querySelectorAll('.guide a')];
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      body.style.backgroundColor = entry.target.dataset.tone || '#000000';
      links.forEach((a) => a.removeAttribute('aria-current'));
      const current = byId.get(entry.target.id);
      if (current) current.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  document.querySelectorAll('.room').forEach((room) => io.observe(room));
})();
