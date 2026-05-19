// ─────────────────────────────────────────────────────────────
//  ВСИЧКО ЗА РЕДАКТИРАНЕ Е ТУК.
//  ⚠️ Цените и работното време са PLACEHOLDER — дозапитай студиото.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'The Beauty Space',
  tagline: 'Love yourself more',
  description:
    'Красота, козметика и лична грижа в сърцето на Благоевград — маникюр, педикюр, вежди, мигли и физиотерапия.',
  address: 'ул. Иван Михайлов 43Б, Благоевград 2700',
  phone: '+359 000 000 000', // TODO: дозапитай реален телефон
  instagram: 'https://www.instagram.com/thebeautyspacebg/',
  bookingUrl: 'https://studio24.bg/',
};

export const hours = [
  // TODO: потвърди реалното работно време
  { day: 'Понеделник – Петък', time: '09:00 – 19:00' },
  { day: 'Събота', time: '10:00 – 16:00' },
  { day: 'Неделя', time: 'Затворено' },
];

export const services = [
  {
    category: 'Маникюр и педикюр',
    specialist: 'Патрисия Венелинова',
    items: [
      { name: 'Класически маникюр', price: 'от 00 лв' },
      { name: 'Маникюр с гел лак', price: 'от 00 лв' },
      { name: 'Класически педикюр', price: 'от 00 лв' },
      { name: 'Педикюр с гел лак', price: 'от 00 лв' },
    ],
  },
  {
    category: 'Вежди и мигли',
    specialist: 'Катерина Кулева',
    items: [
      { name: 'Оформяне на вежди', price: 'от 00 лв' },
      { name: 'BoldBrows / ламиниране', price: 'от 00 лв' },
      { name: 'Поставяне на мигли', price: 'от 00 лв' },
      { name: 'Лифтинг на мигли', price: 'от 00 лв' },
    ],
  },
  {
    category: 'Физиотерапия',
    specialist: 'Стефани Момчилова',
    items: [
      { name: 'Терапевтичен масаж', price: 'от 00 лв' },
      { name: 'Възстановителна терапия', price: 'от 00 лв' },
    ],
  },
];

export const team = [
  {
    name: 'Катерина Кулева',
    role: 'Вежди, мигли и козметични процедури',
    instagram: 'https://www.instagram.com/katerinakuleva_boldbrows/',
  },
  {
    name: 'Патрисия Венелинова',
    role: 'Маникюр и педикюр',
    instagram: 'https://www.instagram.com/patrisiyavenelinova/',
  },
  {
    name: 'Стефани Момчилова',
    role: 'Физиотерапевт',
    instagram: 'https://www.instagram.com/stefani_momchilova_varga/',
  },
];

export const nav = [
  { label: 'Начало', href: '/' },
  { label: 'Услуги', href: '/services' },
  { label: 'Екип', href: '/about' },
  { label: 'Контакти', href: '/contact' },
];