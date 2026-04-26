import React from 'react';
import { Pressable, Text, StyleSheet, View, ActivityIndicator } from 'react-native';
import { colors, radius, spacing, type } from '../theme';

export default function PrimaryButton({ title, onPress, variant = 'primary', loading, icon, style }) {
  const palette = variant === 'primary'
    ? { bg: colors.primary, fg: '#fff' }
    : variant === 'danger'
    ? { bg: colors.danger, fg: '#fff' }
    : { bg: colors.surfaceAlt, fg: colors.text };

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: palette.bg, opacity: pressed ? 0.85 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.fg} />
      ) : (
        <View style={styles.row}>
          {icon ? <Text style={[styles.icon, { color: palette.fg }]}>{icon}</Text> : null}
          <Text style={[styles.label, { color: palette.fg }]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  icon: { fontSize: 16, fontWeight: '700' },
  label: { ...type.h3, letterSpacing: 0.4 },
});
