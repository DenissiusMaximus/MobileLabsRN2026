import { StyleSheet, Text, View } from 'react-native';
import ClickerObject from '../components/ClickerObject';
import { COLORS } from '../constants/theme';
import { useGame } from '../context/GameContext';

export default function GameScreen() {
  const { score, lastAction, resetCount } = useGame();

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.score}>Очки: {score}</Text>
        {lastAction && <Text style={styles.last}>{lastAction}</Text>}
      </View>

      <ClickerObject key={resetCount} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  top: { alignItems: 'center', paddingVertical: 16, gap: 4 },
  score: { color: COLORS.text, fontSize: 32, fontWeight: '700' },
  last: { color: COLORS.muted, fontSize: 15 },
});
