const video = document.querySelector('#inviteVideo');
const soundButton = document.querySelector('#soundButton');

soundButton?.addEventListener('click', () => {
  video.muted = !video.muted;
  soundButton.querySelector('.sound-label').textContent = video.muted ? 'со звуком' : 'выключить звук';
  soundButton.querySelector('.sound-icon').textContent = video.muted ? '♪' : '×';
  soundButton.setAttribute('aria-label', video.muted ? 'Включить звук' : 'Выключить звук');
  if (video.paused) video.play();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('.phrase').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.phrase').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
  });
});

document.querySelectorAll('.accordion details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.accordion details').forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});
