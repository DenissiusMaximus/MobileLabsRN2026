import { Ionicons } from '@expo/vector-icons';
import { Directory, File, Paths } from 'expo-file-system';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../constants/colors';
import { formatBytes, formatDate, getFileType } from '../utils/format';

export default function InfoScreen() {
  const { path, isDirectory } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  let rows;
  if (isDirectory === '1') {
    const dir = new Directory(Paths.document, path);
    const info = dir.info();
    rows = [
      ['Назва', dir.name],
      ['Тип', 'Папка'],
      ['Розмір', formatBytes(info.size)],
      ['Елементів усередині', String(dir.list().length)],
      ['Остання зміна', formatDate(info.modificationTime)],
      ['Шлях', dir.uri],
    ];
  } else {
    const file = new File(Paths.document, path);
    const info = file.info();
    rows = [
      ['Назва', file.name],
      ['Тип', getFileType(file.extension)],
      ['Розмір', formatBytes(info.size)],
      ['Остання зміна', formatDate(info.modificationTime)],
      ['Шлях', file.uri],
    ];
  }

  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 16 }]}>
      <View style={styles.iconWrap}>
        {isDirectory === '1' ? (
          <Ionicons name="folder" size={64} color={colors.folder} />
        ) : (
          <Ionicons name="document-text" size={64} color={colors.primary} />
        )}
      </View>
      <View style={styles.card}>
        {rows.map(([label, value], index) => (
          <View key={label} style={[styles.row, index > 0 && styles.rowBorder]}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value} selectable>
              {value}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  iconWrap: { alignItems: 'center', marginVertical: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 12, paddingHorizontal: 14 },
  row: { paddingVertical: 12 },
  rowBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  label: { fontSize: 12, color: colors.muted, marginBottom: 2 },
  value: { fontSize: 16, color: colors.text },
});
