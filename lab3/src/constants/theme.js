export const COLORS = {
  primary: '#2563EB',
  primarySoft: '#DBEAFE',
  background: '#F3F5F9',
  card: '#FFFFFF',
  text: '#111827',
  muted: '#6B7280',
  border: '#E5E7EB',
  danger: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
};

export const STATUS_COLORS = {
  Опубліковано: COLORS.success,
  Чернетка: COLORS.muted,
  'На перевірці': COLORS.warning,
  Активний: COLORS.success,
  Заблокований: COLORS.danger,
};

export const LOG_TYPES = {
  login: { label: 'Вхід у систему', icon: 'log-in-outline', color: COLORS.success },
  logout: { label: 'Вихід із системи', icon: 'log-out-outline', color: COLORS.muted },
  news_create: { label: 'Створення новини', icon: 'add-circle-outline', color: COLORS.primary },
  news_update: { label: 'Редагування новини', icon: 'create-outline', color: COLORS.warning },
  news_delete: { label: 'Видалення новини', icon: 'trash-outline', color: COLORS.danger },
  user_status: { label: 'Зміна статусу користувача', icon: 'swap-horizontal-outline', color: '#7C3AED' },
};
