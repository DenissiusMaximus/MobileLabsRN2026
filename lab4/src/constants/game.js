export const LONG_PRESS_MS = 3000;

export const POINTS = {
  tap: 1,
  doubleTap: 2,
  longPress: 10,
  drag: 1,
  pinch: 3,
  combo: 25,
};

export const TASKS = [
  {
    id: 'taps',
    title: 'Зробити 10 кліків',
    description: 'Натисни на об’єкт 10 разів (Tap).',
    target: 10,
    getCurrent: (stats) => stats.tap,
  },
  {
    id: 'doubleTaps',
    title: 'Зробити подвійний клік 5 разів',
    description: 'Двічі швидко торкнись об’єкта 5 разів (Double Tap).',
    target: 5,
    getCurrent: (stats) => stats.doubleTap,
  },
  {
    id: 'longPress',
    title: `Утримувати об’єкт ${LONG_PRESS_MS / 1000} секунди`,
    description: 'Тримай палець на об’єкті 3 секунди (Long Press).',
    target: 1,
    getCurrent: (stats) => stats.longPress,
  },
  {
    id: 'drag',
    title: 'Перетягнути об’єкт',
    description: 'Перемісти об’єкт по екрану (Pan).',
    target: 1,
    getCurrent: (stats) => stats.drag,
  },
  {
    id: 'fling',
    title: 'Зробити свайп вправо та свайп вліво',
    description: 'Зроби швидкий свайп в обидва боки (Fling).',
    target: 2,
    getCurrent: (stats) => Math.min(stats.flingLeft, 1) + Math.min(stats.flingRight, 1),
  },
  {
    id: 'pinch',
    title: 'Змінити розмір об’єкта',
    description: 'Збільш або зменш об’єкт двома пальцями (Pinch).',
    target: 1,
    getCurrent: (stats) => stats.pinch,
  },
  {
    id: 'score100',
    title: 'Отримати 100 очок',
    description: 'Назбирай 100 очок будь-якими жестами.',
    target: 100,
    getCurrent: (stats, score) => score,
  },
  {
    id: 'combo',
    title: 'Комбо: масштаб + перетягування',
    description: 'Власне завдання: двома пальцями змінюй розмір і пересувай об’єкт (Pinch + Pan).',
    target: 1,
    getCurrent: (stats) => stats.combo,
  },
];

export function getProgress(task, stats, score) {
  const current = Math.min(task.getCurrent(stats, score), task.target);
  return { current, done: current >= task.target };
}
