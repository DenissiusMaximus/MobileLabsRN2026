import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';

export default function AppHeader({ navigation, route, options, back }) {
  const insets = useSafeAreaInsets();
  const isModal = options.presentation === 'modal';

  let icon = 'menu';
  if (isModal) icon = 'close';
  else if (back) icon = 'arrow-back';

  const onPress = () => {
    if (back || isModal) navigation.goBack();
    else navigation.toggleDrawer();
  };

  return (
    <View style={{ backgroundColor: COLORS.primary, paddingTop: insets.top }}>
      <View style={styles.row}>
        <View style={styles.side}>
          <Pressable onPress={onPress} hitSlop={10} style={styles.button}>
            <Ionicons name={icon} size={26} color={COLORS.card} />
          </Pressable>
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {options.title ?? route.name}
        </Text>
        <View style={[styles.side, styles.right]}>{options.headerRight?.()}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  side: { width: 88, flexDirection: 'row', alignItems: 'center' },
  right: { justifyContent: 'flex-end' },
  button: { padding: 6 },
  title: { flex: 1, textAlign: 'center', color: COLORS.card, fontSize: 18, fontWeight: '700' },
});
