// 시안 D: 문장 속 작업 이름에 마우스나 포커스가 닿으면 옆 액자의 이미지와 설명을 바꿈
(() => {
  const img = document.querySelector('.frame img');
  const cap = document.querySelector('.frame figcaption');
  const words = document.querySelectorAll('.w[data-img]');
  if (!img || !words.length) return;

  const show = (w) => {
    if (img.getAttribute('src') !== w.dataset.img) img.src = w.dataset.img;
    cap.textContent = w.dataset.cap;
  };
  words.forEach((w) => {
    w.addEventListener('pointerenter', () => show(w));
    w.addEventListener('focus', () => show(w));
  });

  const preload = () => words.forEach((w) => { new Image().src = w.dataset.img; });
  'requestIdleCallback' in window ? requestIdleCallback(preload) : setTimeout(preload, 1500);
})();
