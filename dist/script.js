const video = document.querySelector('#inviteVideo');
const videoPlay = document.querySelector('#videoPlay');

videoPlay?.addEventListener('click', async () => {
  if (video.ended) video.currentTime = 0;
  video.muted = false;
  await video.play();
});

video?.addEventListener('play', () => videoPlay.classList.add('is-hidden'));
video?.addEventListener('pause', () => {
  if (!video.ended) {
    videoPlay.querySelector('.play-label').innerHTML = 'продолжить<br>просмотр';
    videoPlay.setAttribute('aria-label', 'Продолжить видеоприглашение');
    videoPlay.classList.remove('is-hidden');
  }
});
video?.addEventListener('ended', () => {
  videoPlay.querySelector('.play-label').innerHTML = 'посмотреть<br>ещё раз';
  videoPlay.setAttribute('aria-label', 'Посмотреть видеоприглашение ещё раз');
  videoPlay.classList.remove('is-hidden');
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
