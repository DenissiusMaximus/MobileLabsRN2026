const units = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];

export function formatBytes(bytes) {
  if (bytes == null) return '-';
  let value = bytes;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }
  return `${i === 0 ? value : value.toFixed(1)} ${units[i]}`;
}

export function formatDate(ms) {
  if (ms == null) return '-';
  return new Date(ms).toLocaleString('uk-UA');
}

const typeNames = {
  txt: 'Текстовий файл',
  json: 'JSON-файл',
  jpg: 'Зображення JPEG',
  jpeg: 'Зображення JPEG',
  png: 'Зображення PNG',
  pdf: 'PDF-документ',
  mp3: 'Аудіофайл',
  mp4: 'Відеофайл',
};

export function getFileType(extension) {
  const ext = extension.replace('.', '').toLowerCase();
  if (!ext) return 'Файл без розширення';
  return typeNames[ext] ?? `Файл .${ext}`;
}
