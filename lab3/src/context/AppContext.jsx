import { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';

import { ADMIN, initialLogs, initialNews, initialUsers } from '@/data/mockData';

const AppContext = createContext(null);

export const emptyNewsFilter = { query: '', category: 'Усі', status: 'Усі' };
export const emptyUserFilter = { query: '', role: 'Усі', status: 'Усі' };

export function AppProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [news, setNews] = useState(initialNews);
  const [users, setUsers] = useState(initialUsers);
  const [logs, setLogs] = useState(initialLogs);
  const [newsFilter, setNewsFilter] = useState(emptyNewsFilter);
  const [userFilter, setUserFilter] = useState(emptyUserFilter);

  const addLog = (type, message) => {
    const log = { id: Date.now(), type, message, actor: ADMIN.email, createdAt: new Date().toISOString() };
    setLogs((prev) => [log, ...prev]);
  };

  const signIn = (email, password) => {
    if (email.trim().toLowerCase() !== ADMIN.email || password !== ADMIN.password) {
      return false;
    }
    addLog('login', `Адміністратор ${ADMIN.email} увійшов у систему`);
    setIsAuth(true);
    return true;
  };

  const signOut = () => {
    addLog('logout', `Адміністратор ${ADMIN.email} вийшов із системи`);
    setIsAuth(false);
  };

  const addNews = (values) => {
    const item = { ...values, id: Date.now(), createdAt: new Date().toISOString() };
    setNews((prev) => [item, ...prev]);
    addLog('news_create', `Створено новину «${item.title}»`);
  };

  const updateNews = (id, values) => {
    setNews((prev) => prev.map((n) => (n.id === id ? { ...n, ...values } : n)));
    addLog('news_update', `Відредаговано новину «${values.title}»`);
  };

  const deleteNews = (item, onDeleted) => {
    Alert.alert('Видалити новину?', `«${item.title}» буде видалено безповоротно.`, [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Видалити',
        style: 'destructive',
        onPress: () => {
          setNews((prev) => prev.filter((n) => n.id !== item.id));
          addLog('news_delete', `Видалено новину «${item.title}»`);
          onDeleted?.();
        },
      },
    ]);
  };

  const toggleUserStatus = (user) => {
    const status = user.status === 'Активний' ? 'Заблокований' : 'Активний';
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, status } : u)));
    addLog('user_status', `Користувача ${user.name} переведено у статус «${status}»`);
  };

  return (
    <AppContext.Provider
      value={{
        isAuth,
        signIn,
        signOut,
        news,
        users,
        logs,
        newsFilter,
        setNewsFilter,
        userFilter,
        setUserFilter,
        addNews,
        updateNews,
        deleteNews,
        toggleUserStatus,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
