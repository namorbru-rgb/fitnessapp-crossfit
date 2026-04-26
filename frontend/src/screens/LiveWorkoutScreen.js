import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, type, radius } from '../theme';
import { useStore } from '../state/store';
import PrimaryButton from '../components/PrimaryButton';
import Chip from '../components/Chip';
import Card from '../components/Card';

export default function LiveWorkoutScreen({ route, navigation }) {
  const wod = route.params?.wod;
  const { recordResult } = useStore();

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);
  const [blockIdx, setBlockIdx] = useState(0);
  const [exIdx, setExIdx] = useState(0);
  const [adjustments, setAdjustments] = useState([]);
  const tickRef = useRef(null);

  useEffect(() => {
    if (running) {
      tickRef.current = setInterval(() => setElapsed(s => s + 1), 1000);
      return () => clearInterval(tickRef.current);
    }
  }, [running]);

  if (!wod) {
    return <View style={styles.bg}><Text style={styles.empty}>Kein WOD geladen</Text></View>;
  }

  const block = wod.blocks[blockIdx];
  const exercise = block?.exercises?.[exIdx];

  function adjust(direction) {
    const note = direction === 'easier'
      ? `${exercise?.name}: Gewicht/Reps reduziert`
      : `${exercise?.name}: Gewicht/Reps erhöht`;
    setAdjustments(a => [...a, { exId: exercise?.id, direction, at: elapsed }]);
    // visuelles Feedback wäre über Toast
  }

  function next() {
    if (block && exIdx < block.exercises.length - 1) {
      setExIdx(i => i + 1);
    } else if (blockIdx < wod.blocks.length - 1) {
      setBlockIdx(i => i + 1);
      setExIdx(0);
    } else {
      finish();
    }
  }

  function finish() {
    setRunning(false);
    navigation.replace('LogResult', {
      wod,
      duration: elapsed,
      adjustments,
    });
  }

  const totalEx = wod.blocks.reduce((s, b) => s + b.exercises.length, 0);
  const doneEx = wod.blocks.slice(0, blockIdx).reduce((s, b) => s + b.exercises.length, 0) + exIdx;
  const progress = totalEx ? doneEx / totalEx : 0;

  return (
    <View style={styles.bg}>
      <View style={styles.timerWrap}>
        <Text style={styles.timer}>{formatTime(elapsed)}</Text>
        <Text style={styles.timerLabel}>elapsed</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <View style={styles.timerActions}>
          <Pressable onPress={() => setRunning(r => !r)} style={styles.tBtn}>
            <Text style={styles.tBtnText}>{running ? '⏸' : '▶'}</Text>
          </Pressable>
          <Pressable onPress={() => setElapsed(0)} style={styles.tBtn}>
            <Text style={styles.tBtnText}>⟲</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {block ? (
          <>
            <Text style={styles.eyebrow}>BLOCK {blockIdx + 1} / {wod.blocks.length}</Text>
            <Text style={styles.blockTitle}>{block.name}</Text>
            <View style={styles.chipRow}>
              <Chip label={`${block.durationMin} min`} />
              <Chip label={`Intensität ${block.intensity}/10`} />
              <Chip label={block.goal} />
            </View>

            {exercise ? (
              <Card style={{ marginTop: spacing.lg }} accent={colors.primary}>
                <Text style={styles.exEyebrow}>ÜBUNG {exIdx + 1} / {block.exercises.length}</Text>
                <Text style={styles.exName}>{exercise.name}</Text>
                <Text style={styles.exMeta}>
                  {[exercise.scheme, exercise.reps != null && `${exercise.reps} reps`, exercise.weight && `${exercise.weight} kg`, exercise.distance, exercise.duration]
                    .filter(Boolean).join(' · ')}
                </Text>
                {exercise.rpe ? <Text style={styles.exRpe}>Ziel-RPE {exercise.rpe}/10</Text> : null}
              </Card>
            ) : null}

            <Text style={styles.adjustTitle}>Live-Anpassung</Text>
            <View style={styles.adjustRow}>
              <PrimaryButton
                title="Zu leicht"
                variant="secondary"
                icon="↑"
                onPress={() => adjust('harder')}
                style={{ flex: 1 }}
              />
              <PrimaryButton
                title="Zu schwer"
                variant="secondary"
                icon="↓"
                onPress={() => adjust('easier')}
                style={{ flex: 1 }}
              />
            </View>

            <PrimaryButton
              title={exIdx < (block.exercises.length - 1) || blockIdx < wod.blocks.length - 1 ? 'Nächste Übung' : 'Training beenden'}
              icon="→"
              onPress={next}
              style={{ marginTop: spacing.lg }}
            />
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: colors.bg },
  empty: { color: colors.text, padding: spacing.xl },
  timerWrap: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'center',
  },
  timer: { fontSize: 56, fontVariant: ['tabular-nums'], color: colors.primary, fontWeight: '800' },
  timerLabel: { ...type.small, color: colors.textMuted, letterSpacing: 2, textTransform: 'uppercase' },
  progressBar: { height: 4, backgroundColor: colors.surfaceAlt, borderRadius: 2, marginTop: spacing.md, alignSelf: 'stretch', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.primary },
  timerActions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  tBtn: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.border,
  },
  tBtnText: { color: colors.text, fontSize: 20 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
  eyebrow: { ...type.small, color: colors.primary, letterSpacing: 2 },
  blockTitle: { ...type.display, color: colors.text, marginTop: 2 },
  chipRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: spacing.sm },
  exEyebrow: { ...type.small, color: colors.textMuted, letterSpacing: 1.5 },
  exName: { ...type.h1, color: colors.text, marginTop: 4 },
  exMeta: { ...type.body, color: colors.text, marginTop: 6 },
  exRpe: { ...type.small, color: colors.warn, marginTop: 4 },
  adjustTitle: { ...type.h3, color: colors.text, marginTop: spacing.xl, marginBottom: spacing.sm },
  adjustRow: { flexDirection: 'row', gap: spacing.sm },
});
