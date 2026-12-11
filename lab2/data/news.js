const categories = ['Технології', 'Наука', 'Освіта', 'Спорт', 'Культура', 'Економіка'];
const subjects = [
  'Мобільна розробка',
  'Штучний інтелект',
  'Університетські олімпіади',
  'Відкриті лекції',
  'Студентські стартапи',
  'Кібербезпека',
  'Хмарні сервіси',
  'Хакатон',
];
const events = [
  'набирає популярності серед студентів',
  'представили нові результати',
  'оголосили про старт реєстрації',
  'підбили підсумки тижня',
  'відкрили нові можливості для навчання',
  'стали темою публічного обговорення',
];

export const MAX_NEWS = 300;

const startTime = Date.UTC(2026, 10, 28, 12, 0, 0);

export function getNewsItem(id) {
  const subject = subjects[Math.abs(id) % subjects.length];
  const event = events[Math.abs(id * 3) % events.length];

  return {
    id,
    title: `Новина №${id}: ${subject} ${event}`,
    summary: `Коротко про головне: ${subject.toLowerCase()} ${event}.`,
    body:
      `${subject} ${event}. Це повний текст новини №${id}.\n\n` +
      'Сторінка деталей відкрита через динамічний маршрут [id]: ' +
      'ідентифікатор отримано в хуку useLocalSearchParams.\n\n' +
      'Текст демонстраційний і використовується лише для лабораторної роботи.',
    category: categories[Math.abs(id) % categories.length],
    date: new Date(startTime - id * 47 * 60 * 1000),
  };
}

export function getNews(from, count) {
  return Array.from({ length: count }, (_, i) => getNewsItem(from + i));
}

export function formatDate(date) {
  return date.toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
