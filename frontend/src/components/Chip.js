import React from 'react';
import { Text, View, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, type } from '../theme';

export default function Chip({ label, active, onPress, color }) {
  return (
    <Pressable onPress={onPress} style={[
      styles.chip,
      active && { backgroundColor: color || colors.primary, borderColor: color || colors.primary },
    ]}>
      <Text style={[styles.text, active && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { ...type.small, color: colors.text },
});
