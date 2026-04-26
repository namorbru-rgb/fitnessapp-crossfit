import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, radius, spacing, type } from '../theme';

const KIND_META = {
  warmup:   { color: '#3DDC84', icon: '🔥', label: 'Warm-up' },
  strength: { color: '#FF4F1F', icon: '🏋️', label: 'Strength' },
  wod:      { color: '#F4B400', icon: '⚡', label: 'Main WOD' },
  finisher: { color: '#FF453A', icon: '💥', label: 'Finisher' },
  cooldown: { color: '#62B0FF', icon: '🧘', label: 'Cooldown' },
};

export default function BlockCard({ block, onExercisePress }) {
  const meta = KIND_META[block.kind] || { color: colors.primary, icon: '•', label: block.kind };

  return (
    <View style={[styles.card, { borderLeftColor: meta.color }]}>
      <View style={styles.head}>
        <View style={styles.headLeft}>
          <Text style={styles.icon}>{meta.icon}</Text>
          <View>
            <Text style={styles.title}>{meta.label}</Text>
            <Text style={styles.meta}>
              {block.durationMin} min · Intensität {block.intensity}/10 · {block.goal}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.exercises}>
        {(block.exercises || []).map((ex, i) => (
          <Pressable
            key={`${ex.id}-${i}`}
            onPress={() => onExercisePress?.(ex)}
            style={({ pressed }) => [styles.exRow, pressed && { backgroundColor: colors.surfaceAlt }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.exName}>{ex.name}</Text>
              <Text style={styles.exMeta}>
                {[
                  ex.scheme,
                  ex.reps != null ? `${ex.reps} reps` : null,
                  ex.weight ? `${ex.weight} kg` : null,
                  ex.distance,
                  ex.duration,
                  ex.rpe ? `RPE ${ex.rpe}` : null,
                ].filter(Boolean).join(' · ')}
              </Text>
            </View>
            <Text style={styles.chev}>›</Text>
          </Pressable>
        ))}
        {!block.exercises?.length && (
          <Text style={styles.empty}>Keine Übungen geplant</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  head: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  icon: { fontSize: 22 },
  title: { ...type.h3, color: colors.text },
  meta: { ...type.small, color: colors.textMuted, marginTop: 2 },
  exercises: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  exRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.sm,
    paddingHorizontal: 6,
  },
  exName: { ...type.body, color: colors.text, fontWeight: '600' },
  exMeta: { ...type.small, color: colors.textMuted, marginTop: 2 },
  chev: { color: colors.textMuted, fontSize: 22, paddingHorizontal: 6 },
  empty: { ...type.small, color: colors.textMuted, padding: spacing.md, fontStyle: 'italic' },
});
