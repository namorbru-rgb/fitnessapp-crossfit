import React from 'react';
import { ScrollView, View, Text, StyleSheet, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, type, radius } from '../theme';
import { useStore } from '../state/store';
import BlockCard from '../components/BlockCard';
import PrimaryButton from '../components/PrimaryButton';
import Chip from '../components/Chip';

const PHASE_LABEL = {
  strength: 'Kraftaufbau', vo2max: 'VO₂max', technique: 'Technik', deload: 'Deload',
};

export default function WhiteboardScreen({ navigation }) {
  const { todayWod, generateToday } = useStore();
  const wod = todayWod;

  if (!wod) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Kein Training generiert</Text>
          <PrimaryButton title="WOD generieren" onPress={generateToday} style={{ marginTop: spacing.lg }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.banner}>
          <Text style={styles.bannerEyebrow}>WHITEBOARD</Text>
          <Text style={styles.bannerTitle}>{wod.templateName}</Text>
          <View style={styles.bannerRow}>
            <Chip label={`${wod.duration} min`} />
            <Chip label={`Phase: ${PHASE_LABEL[wod.cyclePhase] || wod.cyclePhase}`} />
            <Chip label={`Woche ${wod.cycleWeek}`} />
            <Chip label={`Readiness ${wod.readinessScore}`} />
          </View>
        </View>

        {wod.blocks.map((b, i) => (
          <BlockCard
            key={i}
            block={b}
            onExercisePress={(ex) => navigation.navigate('ExerciseDetail', { exercise: ex })}
          />
        ))}

        <View style={styles.actionRow}>
          <PrimaryButton
            title="Training starten"
            icon="▶"
            onPress={() => navigation.navigate('LiveWorkout', { wod })}
            style={{ flex: 1 }}
          />
          <PrimaryButton
            title="PDF"
            icon="📄"
            variant="secondary"
            onPress={() => Share.share?.({ message: `WOD ${wod.templateName} — ${wod.duration} min` })}
          />
        </View>

        <View style={styles.loadCard}>
          <Text style={styles.loadTitle}>Muskel-Belastung (letzte 14 Tage)</Text>
          {Object.entries(wod.muscleLoad || {}).map(([k, v]) => (
            <View key={k} style={styles.loadRow}>
              <Text style={styles.loadLabel}>{k}</Text>
              <View style={styles.loadBar}>
                <View style={[styles.loadFill, {
                  width: `${Math.min(100, v * 100)}%`,
                  backgroundColor: v > 0.8 ? colors.danger : v > 0.5 ? colors.warn : colors.success,
                }]} />
              </View>
              <Text style={styles.loadValue}>{Math.round(v * 100)}</Text>
            </View>
          ))}
          {!Object.keys(wod.muscleLoad || {}).length && (
            <Text style={styles.loadEmpty}>Noch keine Belastungsdaten</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  emptyTitle: { ...type.h2, color: colors.text },
  banner: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  bannerEyebrow: { ...type.small, color: colors.primary, letterSpacing: 2 },
  bannerTitle: { ...type.display, color: colors.text, marginTop: 4, marginBottom: spacing.md },
  bannerRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  actionRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  loadCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  loadTitle: { ...type.h3, color: colors.text, marginBottom: spacing.md },
  loadRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: spacing.sm },
  loadLabel: { ...type.body, color: colors.textMuted, width: 64, textTransform: 'capitalize' },
  loadBar: { flex: 1, height: 8, backgroundColor: colors.surfaceAlt, borderRadius: 4, overflow: 'hidden' },
  loadFill: { height: '100%' },
  loadValue: { ...type.small, color: colors.text, width: 32, textAlign: 'right' },
  loadEmpty: { ...type.small, color: colors.textMuted, fontStyle: 'italic' },
});
