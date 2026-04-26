import React, { useEffect } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, type } from '../theme';
import { useStore } from '../state/store';
import PrimaryButton from '../components/PrimaryButton';
import Card from '../components/Card';
import StatTile from '../components/StatTile';
import SectionHeader from '../components/SectionHeader';
import Chip from '../components/Chip';

const PHASE_LABEL = {
  strength: 'Kraftaufbau',
  vo2max: 'VO₂max',
  technique: 'Technik',
  deload: 'Deload',
};

export default function HomeScreen({ navigation }) {
  const { user, todayWod, generateToday, readiness } = useStore();

  useEffect(() => {
    if (!todayWod) generateToday();
  }, []);

  const wod = todayWod;
  const score = wod?.readinessScore ?? 0;
  const tier = wod?.readinessTier ?? '—';
  const tierColor =
    tier === 'high' ? colors.success
    : tier === 'normal' ? colors.primary
    : tier === 'reduced' ? colors.warn
    : colors.danger;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroRow}>
          <View>
            <Text style={styles.greeting}>Hi, {user.name.split(' ')[0]}</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}
            </Text>
          </View>
          <View style={styles.streak}>
            <Text style={styles.streakValue}>3</Text>
            <Text style={styles.streakLabel}>Streak</Text>
          </View>
        </View>

        <View style={styles.statRow}>
          <StatTile
            label="Readiness"
            value={score}
            unit="/100"
            accent={tierColor}
            hint={tier.toUpperCase()}
          />
          <StatTile
            label="HRV"
            value={readiness.wearable?.hrv ?? '—'}
            unit="ms"
            accent={colors.success}
            hint="Apple Watch"
          />
          <StatTile
            label="Schlaf"
            value={readiness.wearable?.sleepMinutes ? Math.round(readiness.wearable.sleepMinutes / 60 * 10) / 10 : '—'}
            unit="h"
            accent={colors.warn}
          />
        </View>

        <Card style={{ marginTop: spacing.lg }}>
          <SectionHeader
            title="Heutiges Training"
            subtitle={wod ? `${wod.templateName} · ${wod.duration} min` : 'Wird geladen…'}
          />
          {wod && (
            <>
              <View style={styles.chipRow}>
                <Chip label={`Phase: ${PHASE_LABEL[wod.cyclePhase] || wod.cyclePhase}`} />
                <Chip label={`Woche ${wod.cycleWeek}`} />
                {wod.blocks.map(b => (
                  <Chip key={b.kind} label={b.name} />
                ))}
              </View>

              <PrimaryButton
                title="WOD ansehen"
                icon="📋"
                onPress={() => navigation.navigate('WOD')}
                style={{ marginTop: spacing.md }}
              />
              <PrimaryButton
                title="Training starten"
                icon="▶"
                variant="primary"
                onPress={() => navigation.navigate('LiveWorkout', { wod })}
                style={{ marginTop: spacing.sm }}
              />
            </>
          )}
        </Card>

        <Card style={{ marginTop: spacing.lg }} accent={tierColor}>
          <SectionHeader title="Tagesform melden" subtitle="Beeinflusst die Anpassung sofort" />
          <Text style={styles.bodyText}>
            Schlaf, Energie, Motivation und Soreness in 30 Sekunden erfassen.
          </Text>
          <PrimaryButton
            title="Readiness eintragen"
            icon="❤"
            variant="secondary"
            onPress={() => navigation.navigate('Readiness')}
            style={{ marginTop: spacing.md }}
          />
        </Card>

        {wod?.reasoning?.length ? (
          <Card style={{ marginTop: spacing.lg }}>
            <SectionHeader title="Warum dieses Training?" />
            {wod.reasoning.map((r, i) => (
              <View key={i} style={styles.reasonRow}>
                <Text style={styles.reasonBullet}>›</Text>
                <Text style={styles.reasonText}>{r}</Text>
              </View>
            ))}
          </Card>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  heroRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.lg },
  greeting: { ...type.display, color: colors.text },
  date: { ...type.small, color: colors.textMuted, marginTop: 4, textTransform: 'capitalize' },
  streak: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
  },
  streakValue: { ...type.h1, color: '#fff', lineHeight: 24 },
  streakLabel: { ...type.small, color: '#fff', opacity: 0.8 },
  statRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  chipRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: spacing.sm },
  bodyText: { ...type.body, color: colors.textMuted },
  reasonRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: 6 },
  reasonBullet: { color: colors.primary, ...type.h3 },
  reasonText: { ...type.body, color: colors.text, flex: 1 },
});
