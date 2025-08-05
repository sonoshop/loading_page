
window.addEventListener('DOMContentLoaded', () => {
  const loadingWrapper = document.getElementById('loading-wrapper');
  if (!loadingWrapper) return;

  setTimeout(() => {
    loadingWrapper.classList.add('fade-text');
  }, 1500);

  setTimeout(() => {
    loadingWrapper.classList.add('open');
  }, 2000);

  setTimeout(() => {
    loadingWrapper.remove();
    document.body.style.overflow = 'auto';
  }, 3000);
});
