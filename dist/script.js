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

const countdownCard = document.querySelector('#registrationCountdown');

if (countdownCard) {
  const deadline = new Date(countdownCard.dataset.deadline).getTime();
  const fields = {
    days: document.querySelector('#countDays'),
    hours: document.querySelector('#countHours'),
    minutes: document.querySelector('#countMinutes'),
    seconds: document.querySelector('#countSeconds')
  };
  let countdownInterval;

  const updateCountdown = () => {
    const distance = deadline - Date.now();
    if (distance <= 0) {
      countdownCard.classList.add('is-ended');
      countdownCard.innerHTML = '<div class="countdown-ended"><span>✦</span><strong>Запись завершена</strong><small>До встречи в разговорном клубе</small></div>';
      clearInterval(countdownInterval);
      return;
    }

    const day = 86400000;
    const hour = 3600000;
    const minute = 60000;
    fields.days.textContent = String(Math.floor(distance / day)).padStart(2, '0');
    fields.hours.textContent = String(Math.floor((distance % day) / hour)).padStart(2, '0');
    fields.minutes.textContent = String(Math.floor((distance % hour) / minute)).padStart(2, '0');
    fields.seconds.textContent = String(Math.floor((distance % minute) / 1000)).padStart(2, '0');
  };

  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}
