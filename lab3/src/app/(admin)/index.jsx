import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, STATUS_COLORS } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { NEWS_STATUSES, USER_STATUSES } from '@/data/mockData';
import { formatTime } from '@/utils/format';

function StatCard({ icon, label, value, color }) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: `${color}1F` }]}>
        <Ionicons name={icon} size={26} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function StatusRow({ label, value, total }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={styles.statusHead}>
        <Text style={styles.statusText}>{label}</Text>
        <Text style={styles.statusValue}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { backgroundColor: STATUS_COLORS[label], width: `${total ? (value / total) * 100 : 0}%` },
          ]}
        />
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { news, users, logs } = useApp();
  const [stats, setStats] = useState(null);

  useFocusEffect(
    useCallback(() => {
      setStats({
        news: news.length,
        users: users.length,
        logs: logs.length,
        newsByStatus: NEWS_STATUSES.map((s) => [s, news.filter((n) => n.status === s).length]),
        usersByStatus: USER_STATUSES.map((s) => [s, users.filter((u) => u.status === s).length]),
        updatedAt: formatTime(new Date()),
      });
    }, [news, users, logs]),
  );

  if (!stats) return null;

  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.statsRow}>
        <StatCard icon="newspaper-outline" label="Новин" value={stats.news} color={COLORS.primary} />
        <StatCard icon="people-outline" label="Користувачів" value={stats.users} color={COLORS.success} />
        <StatCard icon="list-outline" label="Записів логу" value={stats.logs} color={COLORS.warning} />
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Новини за статусом</Text>
        {stats.newsByStatus.map(([label, value]) => (
          <StatusRow key={label} label={label} value={value} total={stats.news} />
        ))}
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Користувачі за статусом</Text>
        {stats.usersByStatus.map(([label, value]) => (
          <StatusRow key={label} label={label} value={value} total={stats.users} />
        ))}
      </View>

      <Text style={styles.updated}>Дані оновлено о {stats.updatedAt}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statIcon: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  statValue: { fontSize: 26, fontWeight: '700', color: COLORS.text },
  statLabel: { fontSize: 12, color: COLORS.muted, textAlign: 'center' },
  panel: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  panelTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  statusHead: { flexDirection: 'row', justifyContent: 'space-between' },
  statusText: { color: COLORS.text, fontSize: 14 },
  statusValue: { color: COLORS.text, fontWeight: '600', fontSize: 14 },
  track: { height: 8, borderRadius: 4, backgroundColor: COLORS.border, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  updated: { textAlign: 'center', color: COLORS.muted, fontSize: 12 },
});
