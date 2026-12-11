import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { formatBytes, formatDate, getFileType } from '../utils/format';

export default function FileRow({ item, onOpen, onInfo, onDelete }) {
  const isTxt = item.extension.toLowerCase() === '.txt';

  let icon = 'document';
  let iconColor = colors.muted;
  if (item.isDirectory) {
    icon = 'folder';
    iconColor = colors.folder;
  } else if (isTxt) {
    icon = 'document-text';
    iconColor = colors.primary;
  }

  const subtitle = item.isDirectory
    ? `Папка, ${formatDate(item.modified)}`
    : `${getFileType(item.extension)}, ${formatBytes(item.size)}, ${formatDate(item.modified)}`;

  return (
    <View style={[styles.row, item.isDirectory && styles.folderRow]}>
      <Pressable style={styles.main} onPress={() => onOpen(item)}>
        <Ionicons name={icon} size={30} color={iconColor} />
        <View style={styles.texts}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
        {item.isDirectory && <Ionicons name="chevron-forward" size={20} color={colors.muted} />}
      </Pressable>
      <Pressable style={styles.action} onPress={() => onInfo(item)}>
        <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
      </Pressable>
      <Pressable style={styles.action} onPress={() => onDelete(item)}>
        <Ionicons name="trash-outline" size={22} color={colors.danger} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 10,
    marginHorizontal: 12,
    marginVertical: 4,
    borderLeftWidth: 4,
    borderLeftColor: colors.border,
    overflow: 'hidden',
  },
  folderRow: { borderLeftColor: colors.folder },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center', padding: 12 },
  texts: { flex: 1, marginHorizontal: 12 },
  name: { fontSize: 16, fontWeight: '600', color: colors.text },
  subtitle: { fontSize: 12, color: colors.muted, marginTop: 2 },
  action: { paddingHorizontal: 8, paddingVertical: 12 },
});
