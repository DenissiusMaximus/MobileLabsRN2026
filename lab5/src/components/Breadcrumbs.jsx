import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

export default function Breadcrumbs({ crumbs, atRoot, onUp, onOpen }) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onUp}
        disabled={atRoot}
        style={[styles.upButton, atRoot && styles.upDisabled]}
      >
        <Ionicons name="arrow-up" size={18} color={atRoot ? colors.muted : '#fff'} />
        <Text style={[styles.upText, atRoot && styles.upTextDisabled]}>Вгору</Text>
      </Pressable>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <View key={crumb.uri} style={styles.crumbWrap}>
              {index > 0 && <Ionicons name="chevron-forward" size={14} color={colors.muted} />}
              <Pressable disabled={last} onPress={() => onOpen(crumb.uri)}>
                <Text style={[styles.crumb, last && styles.crumbActive]}>{crumb.name}</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6 },
  upButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 10,
  },
  upDisabled: { backgroundColor: colors.border },
  upText: { color: '#fff', fontWeight: '600', marginLeft: 4 },
  upTextDisabled: { color: colors.muted },
  crumbWrap: { flexDirection: 'row', alignItems: 'center' },
  crumb: { fontSize: 14, color: colors.primary, marginHorizontal: 4 },
  crumbActive: { color: colors.text, fontWeight: '700' },
});
