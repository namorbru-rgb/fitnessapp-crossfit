import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, spacing, type, radius } from '../theme';
import { useStore } from '../state/store';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import Slider5 from '../components/Slider5';
import Chip from '../components/Chip';
import { analyzeSet } from '../../../engine/src';

const FEELINGS = [
  { key: 'easy', label: 'Leicht', color: colors.success },
  { key: 'good', label: 'Gut', color: colors.primary },
  { key: 'hard', label: 'Hart', color: colors.warn },
  { key: 'very_hard', label: 'Sehr hart', color: colors.danger },
];

export default function LogResultScreen({ route, navigation }) {
  const { wod, duration } = route.params || {};
  const { recordResult } = useStore();

  const [rpe, setRpe] = useState(7);
  const [feeling, setFeeling] = useState('good');
  const [rounds, setRounds] = useState('');
  const [reps, setReps] = useState('');
  const [hardest, setHardest] = useState(null);
  const [notes, setNotes] = useState('');
  const [splits, setSplits] = useState({}); // exId → "10+5"

  const allExercises = (wod?.blocks || []).flatMap(b => b.exercises || []);

  function parseSplits(str) {
    return str.split(/[+,\s]+/).map(n => parseInt(n, 10)).filter(n => !isNaN(n));
  }

  function suggestionFor(ex) {
    const splitArr = parseSplits(splits[ex.id] || '');
    if (!ex.reps) return null;
    const actual = splitArr.length ? splitArr.reduce((a, b) => a + b, 0) : ex.reps;
    return analyzeSet({
      plannedReps: ex.reps,
      actualReps: actual,
      splits: splitArr,
      unbroken: splitArr.length <= 1,
      rpe,
    });
  }

  function save() {
    recordResult(wod.id, {
      duration,
      rounds: parseInt(rounds, 10) || null,
      reps: parseInt(reps, 10) || null,
      feeling,
      rpe,
      hardest,
      notes,
      splits,
      loggedAt: new Date().toISOString(),
    });
    navigation.popToTop();
  }

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <Card>
        <Text style={styles.title}>Ergebnis erfassen</Text>
        <Text style={styles.subtitle}>{wod?.templateName} · {Math.round((duration || 0) / 60)} min</Text>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.section}>Performance</Text>
        <View style={styles.row}>
          <Field label="Runden" value={rounds} onChange={setRounds} placeholder="0" />
          <Field label="Reps gesamt" value={reps} onChange={setReps} placeholder="0" />
        </View>

        <Slider5
          label="Anstrengung (RPE-grob)"
          value={Math.ceil(rpe / 2)}
          onChange={v => setRpe(v * 2)}
          accent={colors.warn}
          lowLabel="locker"
          highLabel="all-out"
        />
        <Text style={styles.hint}>RPE: {rpe}/10</Text>

        <Text style={[styles.section, { marginTop: spacing.lg }]}>Gefühl</Text>
        <View style={styles.chipRow}>
          {FEELINGS.map(f => (
            <Chip key={f.key} label={f.label} active={feeling === f.key} onPress={() => setFeeling(f.key)} color={f.color} />
          ))}
        </View>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.section}>Schwerste Übung</Text>
        <View style={styles.chipRow}>
          {allExercises.map(ex => (
            <Chip
              key={ex.id}
              label={ex.name}
              active={hardest === ex.id}
              onPress={() => setHardest(ex.id)}
            />
          ))}
        </View>
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.section}>Satz-Analyse / Splits</Text>
        <Text style={styles.hint}>Wie hast du Sätze aufgeteilt? (z.B. "10+5" oder "6 4")</Text>
        {allExercises.filter(e => e.reps).map(ex => {
          const sug = suggestionFor(ex);
          return (
            <View key={ex.id} style={styles.splitRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.splitName}>{ex.name}</Text>
                <Text style={styles.splitMeta}>Plan: {ex.reps} reps</Text>
                {sug?.suggestion?.note && (
                  <Text style={[styles.splitSug, { color: colors.primary }]}>
                    → {sug.suggestion.note}
                  </Text>
                )}
              </View>
              <TextInput
                value={splits[ex.id] || ''}
                onChangeText={v => setSplits(s => ({ ...s, [ex.id]: v }))}
                placeholder="unbroken"
                placeholderTextColor={colors.textMuted}
                style={styles.splitInput}
              />
            </View>
          );
        })}
      </Card>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.section}>Bemerkungen</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Was lief gut, was nicht…"
          placeholderTextColor={colors.textMuted}
          multiline
          style={styles.notes}
        />
      </Card>

      <PrimaryButton title="Speichern" onPress={save} style={{ marginTop: spacing.xl }} />
    </ScrollView>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType="numeric"
        style={styles.fieldInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  title: { ...type.h1, color: colors.text },
  subtitle: { ...type.body, color: colors.textMuted, marginTop: 4 },
  section: { ...type.h3, color: colors.text, marginBottom: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  field: { flex: 1 },
  fieldLabel: { ...type.small, color: colors.textMuted, marginBottom: 4 },
  fieldInput: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
  },
  hint: { ...type.small, color: colors.textMuted },
  chipRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  splitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  splitName: { ...type.body, color: colors.text, fontWeight: '600' },
  splitMeta: { ...type.small, color: colors.textMuted, marginTop: 2 },
  splitSug: { ...type.small, marginTop: 4 },
  splitInput: {
    width: 110,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.sm,
    color: colors.text,
    textAlign: 'center',
  },
  notes: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
});
