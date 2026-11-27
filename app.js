const PROJECTS = [
  {
    id: 'svetlaya-neoklassika',
    category: 'residential',
    categoryLabel: 'Жилой интерьер',
    title: 'Светлая неоклассика',
    summary:
      'Просторный жилой интерьер в оттенках тёплого камня и белого дерева: объединённая кухня-гостиная, спальня в духе прованса, прихожая с резной консолью и ванная с травертином.',
    photos: [
      {
        src: 'clipboard_2026-11-28_02-08 (2).png',
        caption: 'Гостиная и столовая с панорамными окнами и стеклянными подвесами'
      },
      {
        src: 'clipboard_2026-11-28_02-07 (3).png',
        caption: 'Диванная группа, декоративная лепнина и акцентный торшер'
      },
      {
        src: 'clipboard_2026-11-28_02-07 (2) (1).png',
        caption: 'Обеденная зона и кухня за деревянным порталом'
      },
      {
        src: 'clipboard_2026-11-28_02-08.png',
        caption: 'Прихожая с резной консолью и жалюзийным шкафом'
      },
      {
        src: 'clipboard_2026-11-28_02-07 (2).png',
        caption: 'Спальня с лепным изголовьем и раздвижными жалюзийными дверьми'
      },
      {
        src: 'clipboard_2026-11-28_02-07 (1).png',
        caption: 'Туалетный столик, состаренное зеркало и мягкая зона у окна'
      },
      {
        src: 'clipboard_2026-11-28_02-06.png',
        caption: 'Ванная комната с каменной раковиной на столешнице из массива'
      },
      {
        src: 'clipboard_2026-11-28_02-07.png',
        caption: 'Душевая зона и отделка фактурной плиткой под дерево и камень'
      }
    ]
  },
  {
    id: 'delovoy-orekh',
    category: 'commercial',
    categoryLabel: 'Офисы и кабинеты',
    title: 'Деловой стиль и тёплый орех',
    summary:
      'Современное офисное пространство с отделкой панелями из ореха, стеклянными витринами для документации, трековым освещением, кабинетом руководителя и переговорной.',
    photos: [
      {
        src: 'clipboard_2026-11-28_02-11 (1).png',
        caption: 'Кабинет руководителя со стеновыми панелями «ёлочкой» и кольцевыми светильниками'
      },
      {
        src: 'clipboard_2026-11-28_02-10.png',
        caption: 'Рабочие места с витринными шкафами и линейным освещением'
      },
      {
        src: 'clipboard_2026-11-28_02-11.png',
        caption: 'Лаунж-зона у входа с мраморным столиком и реечной стеной'
      },
      {
        src: 'clipboard_2026-11-28_02-11 (2).png',
        caption: 'Малая переговорная с круглым дубовым столом и терракотовыми акцентами'
      }
    ]
  },
  {
    id: 'kabinet-fitozona',
    category: 'commercial',
    categoryLabel: 'Офисы и кабинеты',
    title: 'Представительский кабинет с фитозоной',
    summary:
      'Светлый кабинет руководителя, совмещённый с переговорной и лаунж-зоной за вертикальными перегородками с живой зеленью и ярким художественным акцентом.',
    photos: [
      {
        src: 'clipboard_2026-11-28_02-13.png',
        caption: 'Переговорная группа, витрины с наградами и зонирование с зеленью'
      },
      {
        src: 'clipboard_2026-11-28_02-13 (2).png',
        caption: 'Рабочее место руководителя на фоне геометрической стены'
      }
    ]
  },
  {
    id: 'eko-ofis-karta',
    category: 'commercial',
    categoryLabel: 'Офисы и кабинеты',
    title: 'Эко-офис и конференц-зал с картой города',
    summary:
      'Конференц-зал и рабочее пространство в природной оливково-древесной гамме: паркет «ёлочка», акустические панели и подсвеченная карта города во всю стену.',
    photos: [
      {
        src: 'clipboard_2026-11-28_02-14.png',
        caption: 'Конференц-зал с панно в виде подсвеченной карты города'
      },
      {
        src: 'clipboard_2026-11-28_02-14 (2).png',
        caption: 'Светлая версия зала с диптихом в природных оттенках и реечной отделкой'
      }
    ]
  }
];

const NEWS_ITEMS = [
  {
    group: 'world',
    source: 'ArchDaily',
    date: '2026',
    title: 'World Architecture Festival 2026: объявлено лучшее здание года',
    excerpt:
      'На Всемирном фестивале архитектуры во Флориде главным проектом года стал кампус Prestige University в Индоре (Индия) от бюро Sanjay Puri Architects с каскадными террасами и пассивным охлаждением.',
    url: 'https://www.archdaily.com'
  },
  {
    group: 'world',
    source: 'Dezeen',
    date: '2026',
    title: 'Завершение ключевых культурных строек и итоги премии Dezeen Awards',
    excerpt:
      'Редакция Dezeen выделила главные общественные и жилые объекты года, сделав акцент на работе с контекстом, природным ландшафтом, термоматериалами и повторном использовании исторических зданий (adaptive reuse).',
    url: 'https://www.dezeen.com'
  },
  {
    group: 'russia',
    source: 'Архи.ру',
    date: '2026',
    title: 'Выставка АРХ Москва, редевелопмент и международное признание',
    excerpt:
      'Российское архитектурное сообщество обсуждает манифест «Архитектура как индустрия», обновление исторического гаража Мельникова под Музей транспорта и присуждение премии European Prize for Architecture 2026.',
    url: 'https://archi.ru'
  },
  {
    group: 'russia',
    source: 'Интерьер+Дизайн',
    date: '2026',
    title: 'Интеллектуальная роскошь, светлая неоклассика и биофильный дизайн',
    excerpt:
      'По обзорам журнала «Интерьер+Дизайн», в жилых и деловых интерьерах лидирует сдержанная архитектурная логика: натуральный камень и дерево, интегрированные системы хранения и живая зелень в офисных зонах.',
    url: 'https://www.interior.ru'
  }
];

const STORAGE_KEY = 'svetly_dom_reviews_v1';

const projectsGrid = document.getElementById('projectsGrid');
const projectsSidebarList = document.getElementById('projectsSidebarList');
const newsGrid = document.getElementById('newsGrid');
const reviewsList = document.getElementById('reviewsList');
const reviewsEmptyState = document.getElementById('reviewsEmptyState');
const reviewsCountBadge = document.getElementById('reviewsCountBadge');

const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalGallery = document.getElementById('modalGallery');
const modalClose = document.getElementById('modalClose');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let activeProjectPhotos = [];
let activeLightboxIndex = 0;

function encodePath(path) {
  return encodeURI(path);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* Render Projects */
function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = list
    .map((project) => {
      const cover = project.photos[0];
      const thumbs = project.photos.slice(0, 4);
      return `
        <article class="project-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Открыть проект ${escapeHtml(project.title)}">
          <div class="project-cover">
            <img src="${encodePath(cover.src)}" alt="${escapeHtml(project.title)}" loading="lazy" />
            <span class="project-photo-count">${project.photos.length} фото</span>
          </div>
          <div class="project-body">
            <span class="project-tag">${escapeHtml(project.categoryLabel)}</span>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-thumbs">
              ${thumbs
                .map(
                  (photo) =>
                    `<img src="${encodePath(photo.src)}" alt="${escapeHtml(photo.caption)}" loading="lazy" />`
                )
                .join('')}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  projectsSidebarList.innerHTML = PROJECTS.map(
    (project) => `
      <li>
        <button type="button" data-project-id="${project.id}">
          ${escapeHtml(project.title)}
          <span>${project.photos.length}</span>
        </button>
      </li>
    `
  ).join('');
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  activeProjectPhotos = project.photos;
  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.summary;

  modalGallery.innerHTML = project.photos
    .map(
      (photo, idx) => `
        <figure class="modal-photo" data-photo-index="${idx}" tabindex="0">
          <img src="${encodePath(photo.src)}" alt="${escapeHtml(photo.caption)}" />
          <figcaption>${escapeHtml(photo.caption)}</figcaption>
        </figure>
      `
    )
    .join('');

  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  projectModal.hidden = true;
  if (lightbox.hidden) {
    document.body.style.overflow = '';
  }
}

function openLightbox(index) {
  if (!activeProjectPhotos.length) return;
  activeLightboxIndex = (index + activeProjectPhotos.length) % activeProjectPhotos.length;
  const item = activeProjectPhotos[activeLightboxIndex];
  lightboxImg.src = encodePath(item.src);
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = `${item.caption} (${activeLightboxIndex + 1} / ${activeProjectPhotos.length})`;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  if (projectModal.hidden) {
    document.body.style.overflow = '';
  }
}

/* Render News */
function renderNews(group = 'all') {
  const items = group === 'all' ? NEWS_ITEMS : NEWS_ITEMS.filter((n) => n.group === group);
  newsGrid.innerHTML = items
    .map(
      (item) => `
        <article class="news-card">
          <div class="news-meta">
            <span class="news-source">${escapeHtml(item.source)}</span>
            <span class="news-date">${escapeHtml(item.date)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.excerpt)}</p>
          <a class="news-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            Читать на портале ${escapeHtml(item.source)} &rarr;
          </a>
        </article>
      `
    )
    .join('');
}

/* Reviews (initially empty, user can leave & store reviews) */
function loadReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReviews(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors in restricted environments
  }
}

function renderReviews() {
  const reviews = loadReviews();
  if (!reviews.length) {
    reviewsEmptyState.hidden = false;
    reviewsList.innerHTML = '';
    reviewsCountBadge.textContent = 'Отзывов пока нет';
    return;
  }

  reviewsEmptyState.hidden = true;
  reviewsCountBadge.textContent = `Отзывов: ${reviews.length}`;

  reviewsList.innerHTML = reviews
    .map((rev) => {
      const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
      return `
        <article class="review-item">
          <div class="review-top">
            <div>
              <div class="review-author">${escapeHtml(rev.author)}</div>
              ${rev.project ? `<div class="review-project">${escapeHtml(rev.project)}</div>` : ''}
            </div>
            <div class="review-stars" aria-label="Оценка ${rev.rating} из 5">${stars}</div>
          </div>
          <p class="review-text">${escapeHtml(rev.text)}</p>
          <div class="review-footer">
            <span>${escapeHtml(rev.date)}</span>
            <button class="review-delete" type="button" data-review-id="${escapeHtml(rev.id)}">Удалить</button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* Event Bindings */
document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

document.querySelectorAll('[data-news-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-news-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderNews(btn.dataset.newsFilter);
  });
});

projectsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-project-id]');
  if (card) openProjectModal(card.dataset.projectId);
});

projectsGrid.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const card = e.target.closest('[data-project-id]');
    if (card) {
      e.preventDefault();
      openProjectModal(card.dataset.projectId);
    }
  }
});

projectsSidebarList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-project-id]');
  if (btn) openProjectModal(btn.dataset.projectId);
});

modalGallery.addEventListener('click', (e) => {
  const fig = e.target.closest('[data-photo-index]');
  if (fig) openLightbox(Number(fig.dataset.photoIndex));
});

modalClose.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
lightboxNext.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.hidden) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
  } else if (!projectModal.hidden && e.key === 'Escape') {
    closeProjectModal();
  }
});

/* Star rating selector */
const starRating = document.getElementById('starRating');
const reviewRatingInput = document.getElementById('reviewRating');

function updateStarUI(val) {
  starRating.querySelectorAll('.star-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.value) <= val);
  });
}

starRating.addEventListener('click', (e) => {
  const btn = e.target.closest('.star-btn');
  if (!btn) return;
  const val = Number(btn.dataset.value);
  reviewRatingInput.value = String(val);
  updateStarUI(val);
});

/* Review form submit */
const reviewForm = document.getElementById('reviewForm');
const reviewError = document.getElementById('reviewError');

reviewForm.addEventListener('submit', (e) => {
  e.preventDefault();
  reviewError.textContent = '';

  const author = document.getElementById('reviewAuthor').value.trim();
  const project = document.getElementById('reviewProject').value.trim();
  const text = document.getElementById('reviewText').value.trim();
  const rating = Number(reviewRatingInput.value) || 5;

  if (!author || !text) {
    reviewError.textContent = 'Пожалуйста, укажите имя и текст отзыва.';
    return;
  }

  const reviews = loadReviews();
  const now = new Date().toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  reviews.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    author,
    project,
    rating,
    text,
    date: now
  });

  saveReviews(reviews);
  renderReviews();
  reviewForm.reset();
  reviewRatingInput.value = '5';
  updateStarUI(5);
});

reviewsList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-review-id]');
  if (!btn) return;
  const id = btn.dataset.reviewId;
  const updated = loadReviews().filter((r) => r.id !== id);
  saveReviews(updated);
  renderReviews();
});

/* Contact form */
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const phone = document.getElementById('contactPhone').value.trim();

  if (!name || !phone) {
    contactStatus.textContent = 'Укажите имя и контакт для обратной связи.';
    return;
  }

  contactStatus.textContent = `Спасибо, ${name}! Заявка сформирована (для отправки на сервер подключите обработчик формы).`;
  contactForm.reset();
});

/* Mobile nav + active link highlight */
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
    link.classList.add('active');
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* Initial render */
renderProjects('all');
renderNews('all');
renderReviews();
