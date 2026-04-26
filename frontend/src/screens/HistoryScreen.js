import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, type, radius } from '../theme';
import { useStore } from '../state/store';
import Card from '../components/Card';
import Chip from '../components/Chip';
import StatTile from '../components/StatTile';

const TEMPLATE_LABEL = {
  standard: 'Standard', strength: 'Krafttag', engine: 'Engine', recovery: 'Recovery', short: 'Kurz-WOD',
};

export default function HistoryScreen() {
  const { history } = useStore();

  const totalSessions = history.length;
  const last7 = history.filter(s => (Date.now() - new Date(s.date)) / 86400000 <= 7).length;
  const totalReps = history.reduce(
    (sum, s) => sum + (s.blocks || []).reduce(
      (b, blk) => b + (blk.exercises || []).reduce((r, e) => r + (e.volume || 0), 0), 0), 0);

  return (
    <SafeAreaView style={styles.bg} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Historie</Text>

        <View style={styles.statRow}>
          <StatTile label="Sessions" value={totalSessions} accent={colors.primary} />
          <StatTile label="Letzte 7T" value={last7} accent={colors.success} />
          <StatTile label="Reps" value={totalReps} accent={colors.warn} />
        </View>

        <Text style={[styles.section, { marginTop: spacing.xl }]}>Trainings</Text>
        {history.length === 0 && (
          <Card><Text style={styles.empty}>Noch keine Trainings absolviert.</Text></Card>
        )}
        {history.slice().reverse().map((s, i) => {
          const totalEx = (s.blocks || []).reduce((n, b) => n + (b.exercises || []).length, 0);
          return (
            <Card key={i} style={{ marginBottom: spacing.md }} accent={colors.primary}>
              <View style={styles.headRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.date}>
                    {new Date(s.date).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })}
                  </Text>
                  <Text style={styles.template}>{TEMPLATE_LABEL[s.template] || s.template}</Text>
                </View>
                <Chip label={`${totalEx} Übungen`} />
              </View>
              <View style={styles.exList}>
                {(s.blocks || []).flatMap(b => b.exercises || []).map((e, j) => (
                  <Text key={j} style={styles.exItem}>· {e.name}</Text>
                ))}
              </View>
            </Card>
          );
        })}

        <Text style={[styles.section, { marginTop: spacing.lg }]}>Progression (Demo)</Text>
        <Card>
          <ProgressRow name="Back Squat" history={[80, 82.5, 85, 87.5, 90]} />
          <ProgressRow name="Deadlift" history={[100, 105, 110, 110, 115]} />
          <ProgressRow name="Strict Press" history={[40, 42.5, 42.5, 45, 45]} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProgressRow({ name, history }) {
  const max = Math.max(...history);
  const min = Math.min(...history);
  return (
    <View style={styles.progRow}>
      <Text style={styles.progName}>{name}</Text>
      <View style={styles.spark}>
        {history.map((v, i) => {
          const h = ((v - min) / (max - min || 1)) * 24 + 4;
          return <View key={i} style={[styles.sparkBar, { height: h }]} />;
        })}
      </View>
      <Text style={styles.progValue}>{history[history.length - 1]} kg</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  title: { ...type.display, color: colors.text, marginBottom: spacing.lg },
  section: { ...type.h2, color: colors.text, marginBottom: spacing.md },
  statRow: { flexDirection: 'row', gap: spacing.sm },
  empty: { ...type.body, color: colors.textMuted, fontStyle: 'italic' },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  date: { ...type.small, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1 },
  template: { ...type.h3, color: colors.text, marginTop: 2 },
  exList: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm },
  exItem: { ...type.body, color: colors.textMuted, lineHeight: 22 },
  progRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.md },
  progName: { ...type.body, color: colors.text, flex: 1, fontWeight: '600' },
  spark: { flexDirection: 'row', gap: 3, alignItems: 'flex-end', height: 32 },
  sparkBar: { width: 6, backgroundColor: colors.primary, borderRadius: 1.5 },
  progValue: { ...type.h3, color: colors.text, width: 60, textAlign: 'right' },
});
