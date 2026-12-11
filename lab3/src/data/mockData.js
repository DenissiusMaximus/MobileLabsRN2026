import { LOG_TYPES } from '@/constants/theme';

export const ADMIN = {
  name: 'Адміністратор порталу',
  email: 'admin@newsportal.ua',
  password: 'admin123',
};

export const NEWS_STATUSES = ['Опубліковано', 'Чернетка', 'На перевірці'];
export const USER_STATUSES = ['Активний', 'Заблокований'];
export const USER_ROLES = ['Адміністратор', 'Редактор', 'Модератор', 'Читач'];
export const CATEGORIES = ['Політика', 'Економіка', 'Спорт', 'Технології', 'Культура', 'Суспільство', 'Наука'];

const subjects = [
  'Уряд',
  'Національна збірна',
  'Наукова група',
  'Міська рада',
  'Український стартап',
  'Центральний банк',
  'Столичний театр',
  'Університет',
];

const events = [
  'презентував нову програму розвитку',
  'оголосив про старт масштабного проєкту',
  'підбив підсумки року',
  'відкрив набір на безкоштовні курси',
  'ухвалив важливе рішення',
  'представив результати дослідження',
  'запустив онлайн-сервіс для громадян',
];

const sentences = [
  'За словами представників організації, нова ініціатива розрахована на кілька років.',
  'Експерти зазначають, що результати стануть помітними вже найближчими місяцями.',
  'Подробиці буде оприлюднено на офіційному сайті після завершення консультацій.',
  'Фінансування проєкту забезпечать як державні, так і приватні партнери.',
  'Редакція продовжує стежити за розвитком подій і оновлюватиме матеріал.',
];

const lastNames = ['Шевченко', 'Коваленко', 'Бондаренко', 'Мельник', 'Ткаченко', 'Кравченко', 'Олійник', 'Савченко'];
const firstNames = ['Андрій', 'Олена', 'Іван', 'Марія', 'Петро', 'Наталія', 'Василь', 'Оксана', 'Дмитро'];

const HOUR = 60 * 60 * 1000;
const now = Date.now();

export const initialNews = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  title: `${subjects[i % subjects.length]} ${events[(i * 3) % events.length]} №${i + 1}`,
  category: CATEGORIES[(i * 2) % CATEGORIES.length],
  status: NEWS_STATUSES[i % NEWS_STATUSES.length],
  imageUrl: `https://picsum.photos/seed/lab3news${i + 1}/640/360`,
  text: [0, 1, 2].map((k) => sentences[(i + k) % sentences.length]).join(' '),
  createdAt: new Date(now - i * 7 * HOUR).toISOString(),
}));

export const initialUsers = Array.from({ length: 55 }, (_, i) => ({
  id: i + 1,
  name: `${lastNames[i % lastNames.length]} ${firstNames[(i * 2) % firstNames.length]}`,
  email: `user${i + 1}@example.com`,
  role: i === 0 ? USER_ROLES[0] : USER_ROLES[i % USER_ROLES.length],
  status: i % 6 === 5 ? 'Заблокований' : 'Активний',
}));

const logTypes = Object.keys(LOG_TYPES);

export const initialLogs = Array.from({ length: 55 }, (_, i) => {
  const type = logTypes[(i * 5) % logTypes.length];
  const messages = {
    login: `Адміністратор ${ADMIN.email} увійшов у систему`,
    logout: `Адміністратор ${ADMIN.email} вийшов із системи`,
    news_create: `Створено новину «${initialNews[i].title}»`,
    news_update: `Відредаговано новину «${initialNews[i].title}»`,
    news_delete: `Видалено новину «${initialNews[i].title}»`,
    user_status: `Користувача ${initialUsers[i].name} переведено у статус «Заблокований»`,
  };
  return {
    id: i + 1,
    type,
    message: messages[type],
    actor: ADMIN.email,
    createdAt: new Date(now - i * 3 * HOUR).toISOString(),
  };
});
