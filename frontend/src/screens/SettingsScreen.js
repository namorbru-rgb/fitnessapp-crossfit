import React from 'react';
import { ScrollView, View, Text, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, type, radius } from '../theme';
import { useStore } from '../state/store';
import Card from '../components/Card';
import Chip from '../components/Chip';
import PrimaryButton from '../components/PrimaryButton';

const DAYS = [
  { key: 'mon', label: 'Mo' }, { key: 'tue', label: 'Di' }, { key: 'wed', label: 'Mi' },
  { key: 'thu', label: 'Do' }, { key: 'fri', label: 'Fr' }, { key: 'sat', label: 'Sa' }, { key: 'sun', label: 'So' },
];

const EQUIPMENT = [
  'barbell', 'rack', 'kettlebell', 'dumbbells', 'pullup_bar', 'rings',
  'rower', 'bike', 'skierg', 'rope', 'sandbag', 'wall', 'ghd', 'bench', 'yoke',
];

const GOALS = ['strength', 'vo2max', 'fat_loss', 'technique', 'mobility', 'gymnastics'];

const RESTRICTIONS = ['knee', 'shoulder', 'back', 'wrist'];

const WEARABLES = [
  { key: 'apple_health', label: 'Apple Health', icon: '🍎' },
  { key: 'garmin', label: 'Garmin Connect', icon: '⌚' },
  { key: 'polar', label: 'Polar Flow', icon: '❄️' },
];

export default function SettingsScreen() {
  const { user, setUser } = useStore();

  function toggle(key, value) {
    setUser(u => {
      const arr = u[key] || [];
      return {
        ...u,
        [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value],
      };
    });
  }

  return (
    <SafeAreaView style={styles.bg} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Einstellungen</Text>

        <Card>
          <Text style={styles.sectionTitle}>Profil</Text>
          <Row label="Name" value={user.name} />
          <Row label="Level" value={['', 'Beginner', 'Intermediate', 'Advanced', 'Elite'][user.level]} />
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Trainings-Tage</Text>
          <Text style={styles.hint}>Standard: Mo / Mi / Fr · 05:00</Text>
          <View style={styles.chipRow}>
            {DAYS.map(d => (
              <Chip
                key={d.key}
                label={d.label}
                active={(user.trainingDays || []).includes(d.key)}
                onPress={() => toggle('trainingDays', d.key)}
              />
            ))}
          </View>
          <View style={styles.timeRow}>
            <Row label="Trainingszeit" value={user.trainingTime || '05:00'} />
            <Row label="Bereitstellung" value="36h vorher" />
          </View>
          <View style={styles.timeRow}>
            <Row label="Standard-Dauer" value={`${user.defaultDurationMin || 60} min`} />
          </View>
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Ziele</Text>
          <View style={styles.chipRow}>
            {GOALS.map(g => (
              <Chip
                key={g}
                label={g.replace('_', ' ')}
                active={(user.goals || []).includes(g)}
                onPress={() => toggle('goals', g)}
              />
            ))}
          </View>
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Equipment</Text>
          <Text style={styles.hint}>Was steht dir zur Verfügung?</Text>
          <View style={styles.chipRow}>
            {EQUIPMENT.map(eq => (
              <Chip
                key={eq}
                label={eq.replace('_', ' ')}
                active={(user.equipment || []).includes(eq)}
                onPress={() => toggle('equipment', eq)}
              />
            ))}
          </View>
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Einschränkungen</Text>
          <Text style={styles.hint}>Verletzungen sperren Bewegungsmuster automatisch.</Text>
          <View style={styles.chipRow}>
            {RESTRICTIONS.map(r => (
              <Chip
                key={r}
                label={r}
                active={(user.restrictions || []).includes(r)}
                onPress={() => toggle('restrictions', r)}
                color={colors.danger}
              />
            ))}
          </View>
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Wearables</Text>
          {WEARABLES.map(w => (
            <View key={w.key} style={styles.wRow}>
              <Text style={styles.wIcon}>{w.icon}</Text>
              <Text style={styles.wLabel}>{w.label}</Text>
              <Switch value={w.key === 'apple_health'} thumbColor={colors.primary} />
            </View>
          ))}
        </Card>

        <Card style={{ marginTop: spacing.lg }}>
          <Text style={styles.sectionTitle}>Periodisierung</Text>
          <Row label="Aktueller Zyklus-Start" value={user.cycleStart || '—'} />
          <Text style={styles.hint}>4–6 Wochen Blöcke (Strength → VO₂max → Technik → Deload)</Text>
        </Card>

        <PrimaryButton
          title="Daten exportieren"
          variant="secondary"
          icon="⬇"
          onPress={() => {}}
          style={{ marginTop: spacing.xl }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  title: { ...type.display, color: colors.text, marginBottom: spacing.lg },
  sectionTitle: { ...type.h3, color: colors.text, marginBottom: spacing.sm },
  hint: { ...type.small, color: colors.textMuted, marginBottom: spacing.md },
  chipRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs + 2 },
  rowLabel: { ...type.body, color: colors.textMuted },
  rowValue: { ...type.body, color: colors.text, fontWeight: '600' },
  timeRow: { marginTop: spacing.sm },
  wRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  wIcon: { fontSize: 20 },
  wLabel: { ...type.body, color: colors.text, flex: 1 },
});
