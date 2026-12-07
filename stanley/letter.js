if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
}
const viewer = document.querySelector('#viewer');
const pan = viewer.querySelector('.pan');
const large = document.querySelector('#large');
const scale = document.querySelector('#scale');
document.querySelectorAll('.zoom').forEach(link => link.addEventListener('click', event => {
  if (!viewer.showModal) return;
  event.preventDefault();
  large.src = link.href;
  large.alt = link.querySelector('img').alt;
  pan.classList.remove('magnified');
  scale.textContent = '再放大';
  viewer.showModal();
  pan.scrollTo(0, 0);
}));
scale.addEventListener('click', () => {
  scale.textContent = pan.classList.toggle('magnified') ? '縮細' : '再放大';
});
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
