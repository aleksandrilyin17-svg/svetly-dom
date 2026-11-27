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
    source: 'Dezeen',
    date: '24 ноября 2026',
    title: 'Эстетика тактильности и отказ от «цифрового глянца» в интерьерах',
    excerpt:
      'По аналитике Dezeen, в 2026 году дизайнеры уходят от стерильного минимализма и однотипных рендеров в пользу живых, шероховатых фактур — натурального камня, матового дерева, фактурной штукатурки и предметов с историей.',
    url: 'https://www.dezeen.com/interiors/'
  },
  {
    group: 'world',
    source: 'Paris & Milan Design Week',
    date: '18 ноября 2026',
    title: 'Тренд «Cushcore», мягкая геометрия и возвращение лака',
    excerpt:
      'Европейские недели дизайна отмечают запрос на уют и «мягкую архитектуру» — обилие текстиля, пластичную мебель без жёстких углов, а также точечные акценты из глянцевых и лакированных поверхностей.',
    url: 'https://www.archdaily.com/tag/interior-design'
  },
  {
    group: 'russia',
    source: 'Интерьер+Дизайн',
    date: '11 ноября 2026',
    title: '«Курируемое спокойствие» и сложные природные оттенки вместо белого',
    excerpt:
      'Редакция «Интерьер+Дизайн» выделяет переход к спокойному «тихому люксу»: в палитре доминируют тёплые землистые, оливковые, терракотовые и сливочные оттенки, а также светлая неоклассика с продуманным хранением.',
    url: 'https://www.interior.ru'
  },
  {
    group: 'russia',
    source: 'INMYROOM & Российские СМИ',
    date: '3 ноября 2026',
    title: 'Невидимый умный дом, биофилия и гибридные кабинеты',
    excerpt:
      'Системы климат-контроля, скрытая вентиляция и сценарии освещения всё чаще растворяются в архитектуре стен, а в офисах и квартирах обязательным элементом становятся живая зелень и гибкие зоны для работы и переговоров.',
    url: 'https://www.inmyroom.ru'
  }
];

const SERVICES = {
  residential: {
    num: '01 · Дизайн интерьеров',
    title: 'Жилые пространства',
    lead:
      'Проектируем квартиры и загородные дома, в которых продуманы эргономика, свет, хранение и атмосфера — от классических решений в светлых тонах до современного уютного минимализма.',
    stages: [
      'Обмеры помещения, брифинг и составление технического задания под образ жизни семьи.',
      'Разработка 2–3 вариантов планировочного решения с расстановкой мебели и зонированием.',
      'Стилевая концепция, подбор цветовой палитры, материалов и фотореалистичные 3D-визуализации.',
      'Полный комплект рабочих чертежей для строителей (электрика, свет, сантехника, развёртки стен, раскладка полов и плитки).'
    ],
    deliverables: [
      'Альбом рабочих чертежей и спецификация отделочных материалов',
      'Ведомость мебели, светильников, сантехники и текстиля',
      'Сопровождение на этапе ремонта и комплектации объекта'
    ],
    projectFilter: 'residential'
  },
  commercial: {
    num: '02 · Дизайн интерьеров',
    title: 'Офисы и кабинеты',
    lead:
      'Создаём представительские кабинеты руководителей, переговорные комнаты и рабочие пространства, которые формируют статус компании и поддерживают комфортную работу команды.',
    stages: [
      'Анализ бизнес-процессов, сценариев встреч и функционального зонирования офиса.',
      'Планировочное решение с учётом акустики, освещённости рабочих мест и приватности.',
      'Концепция с натуральным деревом, стеклянными витринами, фитозонами и фирменными акцентами.',
      'Рабочая документация и подбор износостойких коммерческих материалов и мебели.'
    ],
    deliverables: [
      'Проект переговорных, лаунж-зон и кабинетов руководителя',
      'Сценарии архитектурного и трекового освещения',
      'Комплектация офисной мебелью, арт-объектами и озеленением'
    ],
    projectFilter: 'commercial'
  }
};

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

const serviceModal = document.getElementById('serviceModal');
const serviceModalNum = document.getElementById('serviceModalNum');
const serviceModalTitle = document.getElementById('serviceModalTitle');
const serviceModalLead = document.getElementById('serviceModalLead');
const serviceModalBody = document.getElementById('serviceModalBody');
const serviceModalClose = document.getElementById('serviceModalClose');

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
  if (lightbox.hidden && serviceModal.hidden) {
    document.body.style.overflow = '';
  }
}

function openServiceModal(serviceId) {
  const service = SERVICES[serviceId];
  if (!service) return;

  serviceModalNum.textContent = service.num;
  serviceModalTitle.textContent = service.title;
  serviceModalLead.textContent = service.lead;
  serviceModalBody.innerHTML = `
    <div class="service-detail-block">
      <h4>Этапы работы</h4>
      <ol class="service-detail-list">
        ${service.stages.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ol>
    </div>
    <div class="service-detail-block">
      <h4>Что входит в результат</h4>
      <ul class="service-detail-list">
        ${service.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
    </div>
    <div class="service-modal-actions">
      <button type="button" class="btn btn-primary" data-service-projects="${escapeHtml(service.projectFilter)}">
        Смотреть проекты этого направления
      </button>
      <a href="#contacts" class="btn btn-outline" id="serviceToContacts">Обсудить проект</a>
    </div>
  `;

  serviceModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
  serviceModal.hidden = true;
  if (lightbox.hidden && projectModal.hidden) {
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
  } else if (!serviceModal.hidden && e.key === 'Escape') {
    closeServiceModal();
  }
});

/* Interactive Design Service Cards */
document.querySelectorAll('[data-service-id]').forEach((card) => {
  card.addEventListener('click', () => openServiceModal(card.dataset.serviceId));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openServiceModal(card.dataset.serviceId);
    }
  });
});

serviceModalClose.addEventListener('click', closeServiceModal);
serviceModal.addEventListener('click', (e) => {
  if (e.target === serviceModal) closeServiceModal();
});

serviceModalBody.addEventListener('click', (e) => {
  const projBtn = e.target.closest('[data-service-projects]');
  if (projBtn) {
    const filter = projBtn.dataset.serviceProjects;
    document.querySelectorAll('[data-filter]').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === filter);
    });
    renderProjects(filter);
    closeServiceModal();
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (e.target.closest('#serviceToContacts')) {
    closeServiceModal();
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
