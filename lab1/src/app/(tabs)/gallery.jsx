import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONTS } from '../../constants/theme';
import { GALLERY } from '../../data/gallery';

export default function GalleryScreen() {
  const [grid, setGrid] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.heading}>Фотогалерея</Text>
        <View style={styles.toggles}>
          <Pressable
            style={[styles.toggle, grid && styles.toggleActive]}
            onPress={() => setGrid(true)}
          >
            <Ionicons name="grid" size={18} color={grid ? COLORS.card : COLORS.textMuted} />
          </Pressable>
          <Pressable
            style={[styles.toggle, !grid && styles.toggleActive]}
            onPress={() => setGrid(false)}
          >
            <Ionicons name="list" size={18} color={!grid ? COLORS.card : COLORS.textMuted} />
          </Pressable>
        </View>
      </View>
      <FlatList
        key={grid ? 'grid' : 'list'}
        data={GALLERY}
        numColumns={grid ? 2 : 1}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={grid ? styles.row : undefined}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <View style={grid ? styles.gridItem : styles.listItem}>
            <Image source={{ uri: item.uri }} style={styles.image} resizeMode="cover" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  heading: {
    fontSize: 20,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  toggles: {
    flexDirection: 'row',
    gap: 8,
  },
  toggle: {
    width: 36,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: COLORS.primary,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  row: {
    gap: 12,
  },
  gridItem: {
    flex: 1,
    aspectRatio: 1.4,
    marginBottom: 12,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: COLORS.border,
  },
  listItem: {
    width: '100%',
    aspectRatio: 1.6,
    marginBottom: 12,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: COLORS.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
