import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <Pressable style={styles.item} onPress={() => setOpen((value) => !value)}>
      <View style={styles.header}>
        <Text style={styles.question}>{question}</Text>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={COLORS.textMuted}
        />
      </View>
      {open && <Text style={styles.answer}>{answer}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 14,
    marginBottom: 8,
    backgroundColor: COLORS.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  question: { flex: 1, marginRight: 8, fontSize: 15, fontWeight: '600', color: COLORS.text },
  answer: { marginTop: 10, fontSize: 14, lineHeight: 20, color: COLORS.textMuted },
});
