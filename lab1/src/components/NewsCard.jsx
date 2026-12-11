import { Image, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONTS } from '../constants/theme';

export default function NewsCard({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.excerpt} numberOfLines={3}>
          {item.excerpt}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: '100%',
    aspectRatio: 600 / 340,
    backgroundColor: COLORS.border,
  },
  body: {
    padding: 12,
  },
  title: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  date: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  excerpt: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    lineHeight: 18,
    color: '#4A5568',
    marginTop: 6,
  },
});
