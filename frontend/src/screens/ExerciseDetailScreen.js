import React from 'react';
import { ScrollView, View, Text, StyleSheet, Linking } from 'react-native';
import { colors, spacing, type, radius } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import PrimaryButton from '../components/PrimaryButton';
import { getExercise } from '../../../engine/src';

export default function ExerciseDetailScreen({ route, navigation }) {
  const ex = route.params?.exercise || {};
  const full = getExercise(ex.id) || ex;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Text style={styles.name}>{full.name}</Text>
      <View style={styles.chipRow}>
        <Chip label={full.category} />
        <Chip label={full.pattern} />
        <Chip label={`Schwierigkeit ${full.difficulty}/5`} />
      </View>

      <View style={styles.videoBox}>
        <Text style={styles.videoLabel}>📹 Demo-Video</Text>
        <Text style={styles.videoHint}>Tap to play</Text>
      </View>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.sectionTitle}>Vorgabe</Text>
        <View style={styles.specGrid}>
          {ex.scheme && <Spec label="Schema" value={ex.scheme} />}
          {ex.reps != null && <Spec label="Reps" value={ex.reps} />}
          {ex.sets && <Spec label="Sätze" value={ex.sets} />}
          {ex.weight && <Spec label="Gewicht" value={`${ex.weight} kg`} />}
          {ex.distance && <Spec label="Distanz" value={ex.distance} />}
          {ex.duration && <Spec label="Dauer" value={ex.duration} />}
          {ex.rpe && <Spec label="RPE Ziel" value={`${ex.rpe}/10`} />}
        </View>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.sectionTitle}>Technik</Text>
        <Text style={styles.body}>
          {full.technique || 'Saubere Ausführung mit voller Bewegungsamplitude. Kontrolle vor Tempo.'}
        </Text>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.sectionTitle}>Skalierungen</Text>
        <Text style={styles.body}>↓ Leichter: weniger Gewicht, kürzere ROM, Hilfsband</Text>
        <Text style={styles.body}>↑ Schwerer: mehr Gewicht, langsamer, Pause am ROM-Ende</Text>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.sectionTitle}>Ersatzübungen</Text>
        <View style={styles.chipRow}>
          {(full.substitutes || ['Goblet Squat', 'Air Squat']).map(s => (
            <Chip key={typeof s === 'string' ? s : s.name} label={typeof s === 'string' ? s : s.name} />
          ))}
        </View>
      </Card>

      <PrimaryButton
        title="Übung ändern"
        variant="secondary"
        icon="🔄"
        onPress={() => navigation.goBack()}
        style={{ marginTop: spacing.xl }}
      />
    </ScrollView>
  );
}

function Spec({ label, value }) {
  return (
    <View style={styles.specCell}>
      <Text style={styles.specLabel}>{label}</Text>
      <Text style={styles.specValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  name: { ...type.display, color: colors.text },
  chipRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: spacing.sm, marginBottom: spacing.lg },
  videoBox: {
    height: 180,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoLabel: { ...type.h2, color: colors.text },
  videoHint: { ...type.small, color: colors.textMuted, marginTop: 4 },
  sectionTitle: { ...type.h3, color: colors.text, marginBottom: spacing.sm },
  body: { ...type.body, color: colors.textMuted, marginBottom: 4, lineHeight: 20 },
  specGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  specCell: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minWidth: 90,
  },
  specLabel: { ...type.small, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.8 },
  specValue: { ...type.h3, color: colors.text, marginTop: 2 },
});
