const PROJECTS = [
  {
    id: 'svetlaya-neoklassika',
    category: 'residential',
    categoryLabel: 'Жилые интерьеры',
    title: 'Светлая неоклассика',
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
    categoryLabel: 'Общественные пространства',
    title: 'Деловой стиль и тёплый орех',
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
    categoryLabel: 'Общественные пространства',
    title: 'Представительский кабинет с фитозоной',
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
    categoryLabel: 'Общественные пространства',
    title: 'Эко-офис и конференц-зал с картой города',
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

const projectsGrid = document.getElementById('projectsGrid');
const newsGrid = document.getElementById('newsGrid');

const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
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

const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
const navDrawerBackdrop = document.getElementById('navDrawerBackdrop');
const contactPopoverBtn = document.getElementById('contactPopoverBtn');
const contactPopover = document.getElementById('contactPopover');
const scrollTopBtn = document.getElementById('scrollTopBtn');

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

function setProjectFilter(filter = 'all') {
  document.querySelectorAll('[data-filter]').forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });
  renderProjects(filter);
}

/* Render Projects (without descriptions) */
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
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  activeProjectPhotos = project.photos;
  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;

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
  if (projectModal.hidden && serviceModal.hidden) {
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

/* Left Slide-out Drawer & Contact Popover */
function toggleDrawer(force) {
  const shouldOpen = typeof force === 'boolean' ? force : siteNav.hidden;
  siteNav.hidden = !shouldOpen;
  navDrawerBackdrop.hidden = !shouldOpen;
  navToggle.classList.toggle('is-open', shouldOpen);
  navToggle.setAttribute('aria-expanded', String(shouldOpen));
}

navToggle.addEventListener('click', () => toggleDrawer());
navDrawerBackdrop.addEventListener('click', () => toggleDrawer(false));

contactPopoverBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const nextHidden = !contactPopover.hidden;
  contactPopover.hidden = nextHidden;
  contactPopoverBtn.setAttribute('aria-expanded', String(!nextHidden));
});

document.addEventListener('click', (e) => {
  if (!contactPopover.hidden && !e.target.closest('.c-menu')) {
    contactPopover.hidden = true;
    contactPopoverBtn.setAttribute('aria-expanded', 'false');
  }
});

document.getElementById('popoverToContacts').addEventListener('click', () => {
  contactPopover.hidden = true;
  contactPopoverBtn.setAttribute('aria-expanded', 'false');
});

/* Filters & Split Section Jumps */
document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => setProjectFilter(btn.dataset.filter));
});

document.querySelectorAll('[data-jump-filter]').forEach((link) => {
  link.addEventListener('click', () => setProjectFilter(link.dataset.jumpFilter));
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
  } else if (!siteNav.hidden && e.key === 'Escape') {
    toggleDrawer(false);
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
    setProjectFilter(projBtn.dataset.serviceProjects);
    closeServiceModal();
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (e.target.closest('#serviceToContacts')) {
    closeServiceModal();
  }
});

/* Navigation active highlight */
document.querySelectorAll('.dock-link, .drawer-link').forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    document.querySelectorAll('.dock-link, .drawer-link').forEach((item) => {
      item.classList.toggle('active', item.getAttribute('href') === href);
    });
    toggleDrawer(false);
  });
});

/* Scroll-to-top button visibility */
window.addEventListener('scroll', () => {
  scrollTopBtn.hidden = window.scrollY < 420;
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

  contactStatus.textContent = `Спасибо, ${name}! Заявка сформирована. Мы свяжемся с вами по указанному контакту.`;
  contactForm.reset();
});

/* Initial render */
renderProjects('all');
renderNews('all');
