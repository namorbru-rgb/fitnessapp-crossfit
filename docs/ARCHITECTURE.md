# Architektur — WOD Trainer App

Vollständige Implementierung gemäß Spezifikation (siehe `BRIEFING.md` / Root-`README.md`).

## Layer

```
┌─────────────────────────────────────────────┐
│ Frontend (React Native / Expo)              │
│  Screens: Home, Readiness, Whiteboard,      │
│  ExerciseDetail, LiveWorkout, LogResult,    │
│  History, Settings                          │
└────────────────┬────────────────────────────┘
                 │ HTTP/JSON
┌────────────────▼────────────────────────────┐
│ Backend (Express)                           │
│  /api/wods/generate                         │
│  /api/readiness/{score,log}                 │
│  /api/results/{log,analyze-set}             │
│  /api/exercises                             │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│ WOD Engine (regelbasiert, deterministisch)  │
│  - movementPatterns                         │
│  - templates                                │
│  - exerciseDb                               │
│  - readiness                                │
│  - fatigue (HRV-gewichtet, decay)           │
│  - periodization (4-6 Wochen-Phasen)        │
│  - setAnalyzer (Split-Logik §10)            │
│  - wodGenerator (Hauptlogik §11)            │
└────────────────┬────────────────────────────┘
                 │
┌────────────────▼────────────────────────────┐
│ PostgreSQL                                  │
│  users, exercises, training_templates,      │
│  training_blocks, wods, training_results,   │
│  set_execution, readiness_logs,             │
│  wearable_data, weight_history,             │
│  training_cycles                            │
└─────────────────────────────────────────────┘
```

## Engine-Entscheidungslogik

Jede WOD-Generierung folgt dem Pfad:

1. **Readiness Score** (`readiness.js`) – manuelle Inputs + Wearable-Daten → 0-100 + Tier (low/reduced/normal/high)
2. **Periodisierungs-Phase** (`periodization.js`) – aktuelle Phase + Modifier (intensityCap, weights)
3. **Fatigue-Map** (`fatigue.js`) – Belastung pro Bewegungsmuster, time-decay (Halbwertszeit 3 Tage)
4. **Template-Auswahl** (`wodGenerator.selectTemplate`) – kombiniert Score + Phase + User-Fokus
5. **Block-Aufbau** – aus Template, optionale Blöcke werden bei hoher Belastung weggelassen
6. **Übungsauswahl** – pro Block: passende Muster, frische Auswahl, Equipment-Filter, Restriction-Block
7. **Vorgaben** – Schema, Reps, Sätze, Gewicht (history-basiert mit Progression bei niedrigem RPE)

**Niemals zufällig** (Spec §23): jeder Schritt ist deterministisch und nachvollziehbar via `wod.reasoning`.

## Bewegungsmuster

`squat · hinge · push · pull · carry · core · engine` — alle Übungen werden auf diese Muster reduziert, sodass Variation und Belastungsverteilung berechenbar sind.

## Satz-Analyse / Split-Logik (§10)

Nach jedem Training:
- `unbroken + RPE ≤ 6` → Progression (mehr Gewicht/Reps)
- `>3 Splits oder <70% geplante Reps` → Volumen oder Gewicht runter
- `1-3 Splits, ≥85% Reps` → gleiche Reps, ausgewogeneren Split vorschlagen

## Live-Anpassung (§15)

Im `LiveWorkoutScreen` kann der User pro Übung "zu schwer" / "zu leicht" markieren. Diese Adjustments fließen in das nächste Generierungsfenster ein.

## Wearables (§8.2)

Die `WearableData`-Tabelle ist quellenagnostisch (`apple_health | garmin | polar`); HRV, RestingHR, Schlaf und Trainingsbelastung werden in `readiness.calcReadinessScore` mit Baseline verglichen.

## Tests

```bash
cd engine && node test/smoke.js
```

Deckt: Standard-Generierung, Recovery-Trigger bei niedriger Readiness, Equipment- und Restriction-Filter, Set-Analyse-Heuristiken.
