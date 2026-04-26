import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, type } from '../theme';
import { useStore } from '../state/store';
import Slider5 from '../components/Slider5';
import PrimaryButton from '../components/PrimaryButton';
import Card from '../components/Card';
import Chip from '../components/Chip';

const PAIN_AREAS = ['Knie', 'Rücken', 'Schulter', 'Handgelenk', 'Hüfte', 'Knöchel'];

export default function ReadinessScreen({ navigation }) {
  const { readiness, setReadiness, generateToday } = useStore();
  const [local, setLocal] = useState({
    sleep: readiness.sleep ?? 3,
    energy: readiness.energy ?? 3,
    motivation: readiness.motivation ?? 3,
    soreness: readiness.soreness ?? 3,
    pain: readiness.pain ?? [],
  });

  function togglePain(area) {
    setLocal(s => ({
      ...s,
      pain: s.pain.includes(area) ? s.pain.filter(p => p !== area) : [...s.pain, area],
    }));
  }

  function save() {
    setReadiness({ ...readiness, ...local });
    generateToday();
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.bg} contentContainerStyle={styles.container}>
      <Text style={styles.intro}>
        Wie fühlst du dich heute? Diese Werte fließen direkt in den Generator ein.
      </Text>

      <Card>
        <Slider5
          label="Schlafqualität"
          value={local.sleep}
          onChange={v => setLocal(s => ({ ...s, sleep: v }))}
          accent={colors.warn}
          lowLabel="schlecht"
          highLabel="erholt"
        />
        <Slider5
          label="Energielevel"
          value={local.energy}
          onChange={v => setLocal(s => ({ ...s, energy: v }))}
          accent={colors.success}
          lowLabel="müde"
          highLabel="wach"
        />
        <Slider5
          label="Motivation"
          value={local.motivation}
          onChange={v => setLocal(s => ({ ...s, motivation: v }))}
          accent={colors.primary}
          lowLabel="keine"
          highLabel="hoch"
        />
        <Slider5
          label="Muskelkater"
          value={local.soreness}
          onChange={v => setLocal(s => ({ ...s, soreness: v }))}
          accent={colors.danger}
          lowLabel="frisch"
          highLabel="stark"
        />
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.sectionTitle}>Schmerzen / Probleme</Text>
        <Text style={styles.hint}>Markierte Bereiche werden im Training gesperrt.</Text>
        <View style={styles.chipRow}>
          {PAIN_AREAS.map(area => (
            <Chip
              key={area}
              label={area}
              active={local.pain.includes(area)}
              onPress={() => togglePain(area)}
              color={colors.danger}
            />
          ))}
        </View>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.sectionTitle}>Wearable Daten</Text>
        <Text style={styles.hint}>Wird automatisch von Apple Health / Garmin / Polar synchronisiert.</Text>
        <View style={styles.wearableRow}>
          <View style={styles.wearableTile}>
            <Text style={styles.wearableValue}>{readiness.wearable?.hrv ?? '—'}</Text>
            <Text style={styles.wearableLabel}>HRV (ms)</Text>
          </View>
          <View style={styles.wearableTile}>
            <Text style={styles.wearableValue}>{readiness.wearable?.restingHr ?? '—'}</Text>
            <Text style={styles.wearableLabel}>Ruhepuls</Text>
          </View>
          <View style={styles.wearableTile}>
            <Text style={styles.wearableValue}>
              {readiness.wearable?.sleepMinutes
                ? `${Math.floor(readiness.wearable.sleepMinutes / 60)}h ${readiness.wearable.sleepMinutes % 60}m`
                : '—'}
            </Text>
            <Text style={styles.wearableLabel}>Schlaf</Text>
          </View>
        </View>
      </Card>

      <PrimaryButton
        title="Speichern & WOD anpassen"
        onPress={save}
        style={{ marginTop: spacing.xl }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  intro: { ...type.body, color: colors.textMuted, marginBottom: spacing.lg },
  sectionTitle: { ...type.h3, color: colors.text, marginBottom: 4 },
  hint: { ...type.small, color: colors.textMuted, marginBottom: spacing.md },
  chipRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  wearableRow: { flexDirection: 'row', gap: spacing.sm },
  wearableTile: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    padding: spacing.md,
    alignItems: 'center',
  },
  wearableValue: { ...type.h2, color: colors.text },
  wearableLabel: { ...type.small, color: colors.textMuted, marginTop: 2 },
});
