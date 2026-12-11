import { SectionList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FaqItem from '../../components/FaqItem';
import { COLORS } from '../../constants/theme';
import { FAQ_SECTIONS } from '../../data/faq';

export default function FaqScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <SectionList
        sections={FAQ_SECTIONS}
        keyExtractor={(item) => item.question}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => <FaqItem question={item.question} answer={item.answer} />}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.content}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 16, paddingBottom: 16 },
  sectionHeader: {
    paddingVertical: 8,
    marginBottom: 4,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryDark,
    backgroundColor: COLORS.background,
  },
});
