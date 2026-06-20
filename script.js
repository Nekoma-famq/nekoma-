// mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// header background on scroll
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20 ? '0 1px 0 rgba(0,0,0,0.4)' : 'none';
});

// reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => io.observe(el));

// ===== Заявка на вступление -> Google Форма =====
// Форма подключена. Если позже создашь новую форму или изменишь поля —
// обнови url и entry.XXXXXXXXX ниже (инструкция в README).
//
const GOOGLE_FORM_CONFIG = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSfhPBV0t-f5fZ9oGKPJRmVSVZo5DqSEKOfqUgn9fxYr3crGAQ/formResponse",
  entries: {
    character_name:  "entry.581612502",  // "Имя персонажа"
    static_id:        "entry.954378444",  // "Статик ID"
    discord:           "entry.1874758708", // "Discord"
    hours:             "entry.2063448735", // "Часы в игре"
    age_experience:    "entry.1115076581", // "Возраст / опыт в RP"
    why:               "entry.1245979624"  // "Почему хочешь в NEKOMA?"
  }
};

const joinForm = document.getElementById('join-form');

joinForm.addEventListener('submit', function(e){
  e.preventDefault();

  const isConfigured = GOOGLE_FORM_CONFIG.url && Object.values(GOOGLE_FORM_CONFIG.entries).every(Boolean);

  if(!isConfigured){
    alert('Форма заявки пока не подключена. Администратор семьи добавит ссылку на Google Форму в код сайта (GOOGLE_FORM_CONFIG).');
    return;
  }

  const data = new FormData(joinForm);
  const params = new URLSearchParams();
  Object.entries(GOOGLE_FORM_CONFIG.entries).forEach(([fieldName, entryId]) => {
    params.append(entryId, data.get(fieldName) || '');
  });

  const submitBtn = joinForm.querySelector('.form-submit');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправляем…';

  // no-cors: ответ от Google нечитаем для JS, поэтому считаем отправку успешной
  // если сетевой запрос не упал с ошибкой
  fetch(GOOGLE_FORM_CONFIG.url, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params
  })
  .then(() => {
    joinForm.innerHTML = '<div class="form-success">Заявка отправлена. Семья свяжется с тобой в Discord в ближайшее время.</div>';
  })
  .catch(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Отправить заявку';
    alert('Не получилось отправить заявку. Проверь подключение к интернету и попробуй ещё раз.');
  });
});

const hierarchyMembers = {
  I: {
    title: 'Глава семьи',
    description: 'Ключевая категория, которая задаёт курс и защищает репутацию NEKOMA.',
    members: [
      { name: 'Адам Крайт', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=AK' },
      { name: 'Сия', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=SI' }
    ]
  },
  II: {
    title: 'Правая рука',
    description: 'Советники и опора главы — они поддерживают порядок и помогают принимать решения.',
    members: [
      { name: 'Нокс', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=NO' },
      { name: 'Мира', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=MI' }
    ]
  },
  III: {
    title: 'Старшие',
    description: 'Проверенные участники, которые ведут новичков и поддерживают атмосферу.',
    members: [
      { name: 'Рысь', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=RY' },
      { name: 'Сова', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=SO' },
      { name: 'Вихрь', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=VI' }
    ]
  },
  IV: {
    title: 'Участники',
    description: 'Основной состав семьи — активные игроки, которые участвуют во всех делах NEKOMA.',
    members: [
      { name: 'Клык', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=KL' },
      { name: 'Фрост', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=FR' },
      { name: 'Страж', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=ST' }
    ]
  },
  V: {
    title: 'Новички',
    description: 'Те, кто только вступил в семью и проходит адаптацию под защитой старших.',
    members: [
      { name: 'Новый', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=NE' },
      { name: 'Зеро', logo: 'https://via.placeholder.com/64/8b6dff/ffffff?text=ZE' }
    ]
  }
};

const hierarchyModal = document.getElementById('hierarchy-modal');
const hierarchyModalTitle = document.getElementById('hierarchy-modal-title');
const hierarchyModalDesc = document.getElementById('hierarchy-modal-desc');
const hierarchyModalList = document.getElementById('hierarchy-modal-list');
const hierarchyModalClose = document.getElementById('hierarchy-modal-close');

const openHierarchyModal = (rankKey) => {
  const category = hierarchyMembers[rankKey];
  if (!category) return;

  hierarchyModalTitle.textContent = `${rankKey} · ${category.title}`;
  hierarchyModalDesc.textContent = category.description;
  hierarchyModalList.innerHTML = category.members.map(member => `
    <div class="modal-member">
      <img src="${member.logo}" alt="Логотип ${member.name}" class="modal-member-logo">
      <div class="modal-member-info">
        <h5>${member.name}</h5>
        <p>${category.title}</p>
      </div>
    </div>
  `).join('');

  hierarchyModal.classList.add('active');
  hierarchyModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeHierarchyModal = () => {
  hierarchyModal.classList.remove('active');
  hierarchyModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

const rankCards = document.querySelectorAll('.rank[data-rank]');
rankCards.forEach(card => {
  card.addEventListener('click', () => openHierarchyModal(card.dataset.rank));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openHierarchyModal(card.dataset.rank);
    }
  });
});

hierarchyModalClose.addEventListener('click', closeHierarchyModal);
hierarchyModal.addEventListener('click', (event) => {
  if (event.target === hierarchyModal) {
    closeHierarchyModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && hierarchyModal.classList.contains('active')) {
    closeHierarchyModal();
  }
});