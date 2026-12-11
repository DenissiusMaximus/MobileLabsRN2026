import { Ionicons } from '@expo/vector-icons';
import { Directory, File, Paths } from 'expo-file-system';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, BackHandler, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Breadcrumbs from '../components/Breadcrumbs';
import CreateModal from '../components/CreateModal';
import FileRow from '../components/FileRow';
import StorageStats from '../components/StorageStats';
import { colors } from '../constants/colors';

const root = Paths.document;
const trimSlash = (uri) => uri.replace(/\/+$/, '');

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [dir, setDir] = useState(root);
  const [items, setItems] = useState([]);
  const [createMode, setCreateMode] = useState(null);

  const atRoot = trimSlash(dir.uri) === trimSlash(root.uri);

  const loadItems = useCallback(() => {
    try {
      const list = dir.list().map((entry) => {
        const isDirectory = entry instanceof Directory;
        const info = entry.info();
        return {
          entry,
          uri: entry.uri,
          name: entry.name,
          isDirectory,
          extension: isDirectory ? '' : entry.extension,
          size: info.size,
          modified: info.modificationTime,
        };
      });
      list.sort((a, b) => {
        if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
      setItems(list);
    } catch (e) {
      Alert.alert('Не вдалося прочитати папку', e.message);
    }
  }, [dir]);

  useFocusEffect(loadItems);

  const goUp = useCallback(() => {
    if (atRoot) return false;
    setDir(dir.parentDirectory);
    return true;
  }, [atRoot, dir]);

  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', goUp);
      return () => sub.remove();
    }, [goUp])
  );

  const crumbs = [];
  for (let d = dir; trimSlash(d.uri) !== trimSlash(root.uri); d = d.parentDirectory) {
    crumbs.unshift({ name: d.name, uri: d.uri });
  }
  crumbs.unshift({ name: 'Документи', uri: root.uri });

  const relPath = (uri) => decodeURIComponent(uri.slice(root.uri.length));

  const openItem = (item) => {
    if (item.isDirectory) {
      setDir(new Directory(item.uri));
    } else if (item.extension.toLowerCase() === '.txt') {
      router.push({ pathname: '/editor', params: { path: relPath(item.uri) } });
    } else {
      showInfo(item);
    }
  };

  const showInfo = (item) => {
    router.push({
      pathname: '/info',
      params: { path: relPath(item.uri), isDirectory: item.isDirectory ? '1' : '0' },
    });
  };

  const confirmDelete = (item) => {
    Alert.alert(
      'Видалення',
      `Видалити "${item.name}"${item.isDirectory ? ' разом з усім вмістом' : ''}?`,
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Видалити',
          style: 'destructive',
          onPress: () => {
            try {
              item.entry.delete();
              loadItems();
            } catch (e) {
              Alert.alert('Помилка', e.message);
            }
          },
        },
      ]
    );
  };

  const createItem = async (name, content) => {
    const isFile = createMode === 'file';
    let newName = name.trim();
    if (!newName) throw new Error('Введіть назву');
    if (/[\\/:*?"<>|]|^\.+$/.test(newName)) {
      throw new Error('Назва містить недопустимі символи');
    }
    if (isFile && !newName.toLowerCase().endsWith('.txt')) newName += '.txt';
    if (items.some((i) => i.name.toLowerCase() === newName.toLowerCase())) {
      throw new Error('Файл або папка з такою назвою вже існує');
    }

    if (isFile) {
      const file = new File(dir, newName);
      file.create();
      await file.write(content);
    } else {
      new Directory(dir, newName).create();
    }
    setCreateMode(null);
    loadItems();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.title}>Файловий менеджер</Text>
        <Text style={styles.student}>Крамар Д., ІПЗ-24-3</Text>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.uri}
        renderItem={({ item }) => (
          <FileRow item={item} onOpen={openItem} onInfo={showInfo} onDelete={confirmDelete} />
        )}
        ListHeaderComponent={
          <>
            <StorageStats total={Paths.totalDiskSpace} free={Paths.availableDiskSpace} />
            <Breadcrumbs
              crumbs={crumbs}
              atRoot={atRoot}
              onUp={goUp}
              onOpen={(uri) => setDir(new Directory(uri))}
            />
          </>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="folder-open-outline" size={48} color={colors.muted} />
            <Text style={styles.emptyText}>Ця папка порожня</Text>
          </View>
        }
      />
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 10 }]}>
        <Pressable style={styles.createButton} onPress={() => setCreateMode('folder')}>
          <Ionicons name="folder-outline" size={20} color="#fff" />
          <Text style={styles.createText}>Нова папка</Text>
        </Pressable>
        <Pressable style={styles.createButton} onPress={() => setCreateMode('file')}>
          <Ionicons name="document-text-outline" size={20} color="#fff" />
          <Text style={styles.createText}>Новий .txt</Text>
        </Pressable>
      </View>
      {createMode && (
        <CreateModal
          isFile={createMode === 'file'}
          onCancel={() => setCreateMode(null)}
          onCreate={createItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, paddingHorizontal: 16, paddingBottom: 12 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  student: { color: '#DBEAFE', fontSize: 13, marginTop: 2 },
  empty: { alignItems: 'center', paddingVertical: 40 },
  emptyText: { color: colors.muted, marginTop: 8, fontSize: 15 },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: 10,
    paddingHorizontal: 12,
  },
  createButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    marginHorizontal: 6,
  },
  createText: { color: '#fff', fontWeight: '700', marginLeft: 8, fontSize: 15 },
});
