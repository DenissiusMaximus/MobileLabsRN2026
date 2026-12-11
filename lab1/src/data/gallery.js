const PHOTOS = [
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/1f-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/dsc00030-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/dsc05529-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/dsc05550-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/dsc06152-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/dsc09498-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/img_2746-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/11/lisna_oleksandra-173-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/12/dsc02602-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/12/photo_2026-12-03_13-35-37-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/12/photo_2026-12-07_19-50-08-825x510.jpg',
  'https://news.ztu.edu.ua/wp-content/uploads/2026/12/photo_2026-12-09_09-21-59-825x510.jpg',
];

export const GALLERY = PHOTOS.map((uri, i) => ({
  id: String(i + 1),
  title: `Фото ${i + 1}`,
  uri,
}));
