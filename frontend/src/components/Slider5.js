import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, type } from '../theme';

/**
 * 5-Punkt Skala: 1–5 (Schlaf, Energie, Motivation, Soreness)
 */
export default function Slider5({ label, value, onChange, accent = colors.primary, lowLabel, highLabel }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color: accent }]}>{value}/5</Text>
      </View>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map(n => {
          const active = n <= value;
          return (
            <Pressable
              key={n}
              onPress={() => onChange(n)}
              style={[
                styles.dot,
                active ? { backgroundColor: accent, borderColor: accent } : null,
              ]}
            >
              <Text style={[styles.dotText, active && { color: '#fff' }]}>{n}</Text>
            </Pressable>
          );
        })}
      </View>
      {(lowLabel || highLabel) && (
        <View style={styles.scaleLabels}>
          <Text style={styles.scaleText}>{lowLabel}</Text>
          <Text style={styles.scaleText}>{highLabel}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  label: { ...type.h3, color: colors.text },
  value: { ...type.h3 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  dot: {
    flex: 1,
    aspectRatio: 1,
    marginHorizontal: 3,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotText: { ...type.h3, color: colors.textMuted },
  scaleLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
  scaleText: { ...type.small, color: colors.textMuted },
});
