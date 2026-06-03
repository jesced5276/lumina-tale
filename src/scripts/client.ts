import { siteConfig } from '../config/site';
import { legalConfig } from '../config/legal';
import type { PortfolioItem } from '../config/site';

const hues = [220, 280, 35, 160, 320, 200];

function isYoutube(item: { type: string; youtubeId?: string }) {
  return item.type === 'youtube' && item.youtubeId;
}

function createLocalVideo(
  src: string,
  opts: {
    poster?: string;
    muted?: boolean;
    loop?: boolean;
    autoplay?: boolean;
    controls?: boolean;
  }
) {
  const video = document.createElement('video');
  video.src = src;
  if (opts.poster) video.poster = opts.poster;
  video.muted = opts.muted ?? true;
  video.loop = opts.loop ?? false;
  video.autoplay = opts.autoplay ?? false;
  video.controls = opts.controls ?? false;
  video.playsInline = true;
  video.preload = 'metadata';
  return video;
}

function createYoutubeEmbed(id: string, autoplay = false) {
  const iframe = document.createElement('iframe');
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    ...(autoplay ? { autoplay: '1' } : {}),
  });
  iframe.src = `https://www.youtube.com/embed/${id}?${params}`;
  iframe.allow =
    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  iframe.title = 'Видео';
  return iframe;
}

function renderShowreel() {
  const container = document.getElementById('heroShowreel');
  const showreel = siteConfig.showreel;
  if (!container || !showreel) return;

  if (isYoutube(showreel)) {
    container.appendChild(createYoutubeEmbed(showreel.youtubeId!));
    return;
  }

  if (showreel.src) {
    const video = createLocalVideo(showreel.src, {
      poster: showreel.poster,
      muted: true,
      loop: true,
      autoplay: true,
      controls: true,
    });
    video.addEventListener('error', () => {
      container.classList.add('hero-showreel--placeholder');
      container.innerHTML =
        '<p>Добавьте <code>public/videos/showreel.mp4</code> или YouTube ID в src/config/site.ts</p>';
    });
    container.appendChild(video);
  }
}

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  grid.innerHTML = '';

  siteConfig.portfolio.forEach((item, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'portfolio-card';
    card.style.setProperty('--hue', String(hues[i % hues.length]));

    const thumb = document.createElement('div');
    thumb.className = 'portfolio-thumb';

    if (isYoutube(item)) {
      const img = document.createElement('img');
      img.src = `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;
      img.alt = item.title;
      img.loading = 'lazy';
      thumb.appendChild(img);
    } else if (item.src) {
      const video = createLocalVideo(item.src, {
        poster: item.poster,
        muted: true,
        loop: true,
      });
      video.addEventListener('error', () => {
        thumb.classList.add('portfolio-thumb--placeholder');
        video.remove();
      });
      thumb.appendChild(video);

      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) video.play().catch(() => {});
            else video.pause();
          });
        },
        { threshold: 0.35 }
      ).observe(card);

      card.addEventListener('mouseenter', () => video.play().catch(() => {}));
      card.addEventListener('mouseleave', () => video.pause());
    } else {
      thumb.classList.add('portfolio-thumb--placeholder');
    }

    const play = document.createElement('span');
    play.className = 'portfolio-play';
    play.setAttribute('aria-hidden', 'true');
    play.textContent = '▶';

    const title = document.createElement('span');
    title.className = 'portfolio-title';
    title.textContent = item.title;

    thumb.appendChild(play);
    card.append(thumb, title);
    card.addEventListener('click', () => openModal(item));
    grid.appendChild(card);
  });
}

function openModal(item: PortfolioItem) {
  const modal = document.getElementById('videoModal') as HTMLDialogElement | null;
  const inner = document.getElementById('videoModalInner');
  if (!modal || !inner) return;

  inner.innerHTML = '';

  if (isYoutube(item)) {
    inner.appendChild(createYoutubeEmbed(item.youtubeId!, true));
  } else if (item.src) {
    inner.appendChild(
      createLocalVideo(item.src, {
        poster: item.poster,
        muted: false,
        autoplay: true,
        controls: true,
      })
    );
  }

  modal.showModal();
  document.body.classList.add('modal-open');
}

function closeModal() {
  const modal = document.getElementById('videoModal') as HTMLDialogElement | null;
  const inner = document.getElementById('videoModalInner');
  if (!modal) return;
  inner?.querySelectorAll('video').forEach((el) => {
    el.pause();
    el.src = '';
  });
  inner!.innerHTML = '';
  modal.close();
  document.body.classList.remove('modal-open');
}

function initVideos() {
  document.getElementById('videoModalClose')?.addEventListener('click', closeModal);
  document.getElementById('videoModal')?.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).id === 'videoModal') closeModal();
  });
  document.getElementById('videoModal')?.addEventListener('cancel', () => {
    document.body.classList.remove('modal-open');
  });
  renderShowreel();
  renderPortfolio();
}

function initNav() {
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navPill = document.getElementById('navPill');

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 8);
  });

  menuToggle?.addEventListener('click', () => {
    const open = navPill?.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  navPill?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navPill?.classList.remove('open'));
  });
}

function initPackages() {
  document.querySelectorAll('[data-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const select = document.getElementById('package') as HTMLSelectElement | null;
      const value = btn.getAttribute('data-package');
      if (!select || !value) return;
      const map: Record<string, string> = {
        'Базовый тест': 'Базовый тест',
        'Пак 30': 'Пак 30',
        Кастом: 'Кастом',
      };
      select.value = map[value] || '';
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function initSocial() {
  const tgUrl =
    siteConfig.social.telegram ||
    (siteConfig.telegram !== 'your_username'
      ? `https://t.me/${siteConfig.telegram}`
      : '');

  const telegramQuick = document.getElementById('telegramQuick') as HTMLAnchorElement | null;
  if (telegramQuick && tgUrl) telegramQuick.href = tgUrl;

  const socialTg = document.getElementById('socialTg') as HTMLAnchorElement | null;
  if (socialTg && tgUrl) socialTg.href = tgUrl;

  const socialIg = document.getElementById('socialIg') as HTMLAnchorElement | null;
  if (socialIg && siteConfig.social.instagram) {
    socialIg.href = siteConfig.social.instagram;
    socialIg.hidden = false;
  }

  const socialYt = document.getElementById('socialYt') as HTMLAnchorElement | null;
  if (socialYt && siteConfig.social.youtube) {
    socialYt.href = siteConfig.social.youtube;
    socialYt.hidden = false;
  }

  const footerOperator = document.getElementById('footerOperator');
  if (footerOperator && legalConfig.operatorName) {
    footerOperator.textContent = legalConfig.operatorName;
  }
}

function initCookie() {
  const cookieBar = document.getElementById('cookieBar');
  const cookieAccept = document.getElementById('cookieAccept');

  try {
    if (cookieBar && !localStorage.getItem('cookieAccepted')) {
      cookieBar.classList.add('is-visible');
    }
  } catch {
    cookieBar?.classList.add('is-visible');
  }

  cookieAccept?.addEventListener('click', () => {
    try {
      localStorage.setItem('cookieAccepted', '1');
    } catch {
      /* ignore */
    }
    cookieBar?.classList.remove('is-visible');
  });
}

function openTelegramFallback(data: {
  name: string;
  contact: string;
  package: string;
  message: string;
}) {
  const text = encodeURIComponent(
    [
      'Lumina Tale',
      `Имя: ${data.name}`,
      `Контакт: ${data.contact}`,
      `Тариф: ${data.package || '—'}`,
      data.message,
    ].join('\n')
  );

  if (siteConfig.telegram !== 'your_username') {
    window.open(`https://t.me/${siteConfig.telegram}?text=${text}`, '_blank');
  } else {
    window.location.href = `mailto:${siteConfig.email}?subject=Lumina%20Tale&body=${text}`;
  }
}

function initForm() {
  const leadForm = document.getElementById('leadForm') as HTMLFormElement | null;
  const submitBtn = leadForm?.querySelector('.btn-submit') as HTMLButtonElement | null;
  const formStatus = document.getElementById('formStatus');

  leadForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name') as HTMLInputElement;
    const contact = document.getElementById('contact_field') as HTMLInputElement;
    const message = document.getElementById('message') as HTMLTextAreaElement;
    const packageSelect = document.getElementById('package') as HTMLSelectElement;
    const consent = document.getElementById('consent') as HTMLInputElement;

    [name, contact, message].forEach((el) => el?.classList.remove('error'));
    consent?.closest('.form-consent')?.classList.remove('error');

    if (!name?.value.trim() || !contact?.value.trim() || !message?.value.trim() || !consent?.checked) {
      if (!name?.value.trim()) name?.classList.add('error');
      if (!contact?.value.trim()) contact?.classList.add('error');
      if (!message?.value.trim()) message?.classList.add('error');
      if (!consent?.checked) consent?.closest('.form-consent')?.classList.add('error');
      return;
    }

    const payload = {
      name: name.value.trim(),
      contact: contact.value.trim(),
      package: packageSelect?.value || '',
      message: message.value.trim(),
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка…';
    }

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.ok) {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.textContent = 'Заявка отправлена! Ответим в Telegram.';
          formStatus.className = 'form-status form-status--ok';
        }
        leadForm.reset();
      } else if (data.fallback) {
        openTelegramFallback(payload);
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.textContent = 'Откройте Telegram — отправьте сообщение.';
          formStatus.className = 'form-status form-status--info';
        }
      } else {
        throw new Error('fail');
      }
    } catch {
      openTelegramFallback(payload);
      if (formStatus) {
        formStatus.hidden = false;
        formStatus.textContent = 'Не удалось отправить автоматически — открыли Telegram.';
        formStatus.className = 'form-status form-status--info';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить';
      }
    }
  });
}

export function initApp() {
  initNav();
  initPackages();
  initSocial();
  initCookie();
  initVideos();
  initForm();
}

initApp();
