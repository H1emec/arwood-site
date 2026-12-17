const $ = (s) => document.querySelector(s);

// Заявка: сервера нет, поэтому открываем готовое сообщение в WhatsApp.
const form = $('#request');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = form.querySelector('.status');
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const badName = !name;
  const badPhone = phone.replace(/\D/g, '').length < 8;
  form.elements.name.setAttribute('aria-invalid', String(badName));
  form.elements.phone.setAttribute('aria-invalid', String(badPhone));
  if (badName || badPhone) {
    status.textContent = t(badName ? 'Напишите, как к вам обращаться.' : 'В телефоне не хватает цифр: нужно минимум 8.');
    status.dataset.kind = 'error';
    form.elements[badName ? 'name' : 'phone'].focus();
    return;
  }
  const kind = form.elements.kind.value;
  const lines = [`${t('Имя')}: ${name}`, `${t('Телефон')}: ${phone}`];
  if (kind) lines.push(`${t('Тип мебели')}: ${kind}`);
  lines.push(form.what.value.trim());
  location.href = `https://wa.me/37493329972?text=${encodeURIComponent(`${t('Заявка на подбор мебели')}\n${lines.join('\n')}`)}`;
  status.textContent = t('Открываем WhatsApp с вашей заявкой. Если он не запустился, позвоните нам.');
  status.dataset.kind = 'ok';
});

// Окошко заявки: открывается поверх страницы, без перехода вниз. Название работы или породы вписывается в описание.
const askDialog = $('#ask-dialog');
const askForm = $('#ask-form');
window.askFor = (text) => {
  const what = askForm.elements.what;
  if (text) what.value = what.dataset.auto = text;
  else if (what.value === what.dataset.auto) what.value = what.dataset.auto = '';
  askForm.querySelector('.status').textContent = '';
  if (!askDialog.open) askDialog.showModal();
  askForm.elements.name.focus();
};
$('#gallery-ask').addEventListener('click', () => window.askFor());
$('#hero-ask').addEventListener('click', () => window.askFor());
// остальные кнопки «Оставить заявку» без привязки к услуге тоже открывают окошко, а не уводят вниз страницы
for (const b of document.querySelectorAll('.flow-cta a.btn, .sp-side a.btn:not(.ask)')) {
  b.addEventListener('click', (e) => { e.preventDefault(); window.askFor(); });
}
askDialog.querySelector('.close').addEventListener('click', () => askDialog.close());
askDialog.addEventListener('click', (e) => { if (e.target === askDialog) askDialog.close(); });
askForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = askForm.querySelector('.status');
  const f = askForm.elements;
  const name = f.name.value.trim();
  const phone = f.phone.value.trim();
  const bad = { name: !name, phone: phone.replace(/\D/g, '').length < 8, consent: !f.consent.checked };
  for (const k of ['name', 'phone', 'consent']) f[k].setAttribute('aria-invalid', String(bad[k]));
  const first = ['name', 'phone', 'consent'].find((k) => bad[k]);
  if (first) {
    status.textContent = t({ name: 'Напишите, как к вам обращаться.', phone: 'В телефоне не хватает цифр: нужно минимум 8.', consent: 'Поставьте галочку: без согласия мы не можем принять заявку.' }[first]);
    status.dataset.kind = 'error';
    f[first].focus();
    return;
  }
  const lines = [`${t('Имя')}: ${name}`, `${t('Телефон')}: ${phone}`];
  if (f.what.value.trim()) lines.push(f.what.value.trim());
  location.href = `https://wa.me/37493329972?text=${encodeURIComponent(`${t('Заявка на подбор мебели')}\n${lines.join('\n')}`)}`;
  status.textContent = t('Открываем WhatsApp с вашей заявкой. Если он не запустился, позвоните нам.');
  status.dataset.kind = 'ok';
});

// Какая страница открыта, решает адрес: #service-… (страница услуги) или всё остальное (главная).
(() => {
  const home = document.querySelector('main:not(.service-page)');
  const servicePage = $('#service-page');
  const articles = [...document.querySelectorAll('[data-service]')];
  const title = document.title;
  let was = false;
  let savedY = null, savedHash = '', backClicked = false;
  // перед переходом на страницу услуги запоминаем, где стояла главная
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#service-"]');
    if (link && !home.hidden) { savedY = window.scrollY; savedHash = location.hash; }
    if (e.target.closest('.back-link')) backClicked = true;
  }, true);

  function route() {
    const service = articles.find((a) => location.hash === `#service-${a.dataset.service}`);
    home.hidden = !!service;
    servicePage.hidden = !service;
    for (const a of articles) a.hidden = a !== service;
    if (service) {
      const heading = service.querySelector('h1');
      document.title = `${heading.textContent} — ARwood`;
      window.scrollTo({ top: 0, behavior: 'instant' });
      heading.focus({ preventScroll: true });
    } else {
      document.title = title;
      if (was) {
        // раздел главной был скрыт в момент перехода, поэтому прокручиваем к нему сами
        const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        // стрелка «назад» и кнопка браузера возвращают туда, где вы остановились, а пункты меню ведут к своему разделу
        if (savedY !== null && (backClicked || location.hash === savedHash)) window.scrollTo({ top: savedY, behavior: 'instant' });
        else if (target) target.scrollIntoView({ behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
        backClicked = false;
      }
    }
    was = !!service;
  }
  // «Оставить заявку» на странице услуги: название услуги сразу вписываем в форму
  for (const ask of document.querySelectorAll('.ask')) {
    ask.addEventListener('click', (e) => {
      e.preventDefault();
      window.askFor(document.querySelector('[data-service]:not([hidden]) h1').textContent);
    });
  }
  addEventListener('hashchange', route);
  route();
})();

// высота шапки меняется с языком и шириной экрана: от неё считаются отступы при переходе по меню
new ResizeObserver(([entry]) => document.documentElement.style.setProperty('--head', `${entry.target.offsetHeight}px`)).observe($('.top'));

// меню-«бургер» на телефоне: три линии справа от значка телефона открывают панель с разделами
(() => {
  const top = $('.top');
  const burger = $('.burger');
  const set = (open) => { top.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => set(!top.classList.contains('menu-open')));
  top.querySelector('nav').addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top')) set(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) set(false); });
})();

// кнопка «Назад» на телефоне закрывает открытое окно (работа, порода, заявка), а не уводит с сайта
(() => {
  const anyOpen = () => !!document.querySelector('dialog[open]');
  let wasOpen = false;
  const sync = () => {
    const now = anyOpen();
    if (now && !wasOpen) history.pushState({ arwDialog: true }, '');
    else if (!now && wasOpen && history.state && history.state.arwDialog) history.back();
    wasOpen = now;
  };
  const watcher = new MutationObserver(sync);
  for (const d of document.querySelectorAll('dialog')) watcher.observe(d, { attributes: true, attributeFilter: ['open'] });
  addEventListener('popstate', () => {
    if (!anyOpen()) return;
    wasOpen = false;
    for (const d of document.querySelectorAll('dialog[open]')) d.close();
  });
})();

// карта Google тяжёлая: подгружается только по нажатию, чтобы не тормозить прокрутку
$('.map-load').addEventListener('click', (e) => {
  const button = e.currentTarget;
  const frame = document.createElement('iframe');
  frame.title = button.getAttribute('aria-label');
  frame.referrerPolicy = 'no-referrer-when-downgrade';
  frame.src = button.dataset.src;
  button.replaceWith(frame);
});
