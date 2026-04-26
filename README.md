# 🏋️ WOD Trainer App — CrossFit / Functional Fitness

> Intelligenter WOD-Generator: automatisch, personalisiert, progressiv.

## Ziel

Die App erstellt **3 Trainings pro Woche**, vollautomatisch, angepasst an:
- Tagesform (HRV, Schlaf, Energielevel)
- Trainingshistorie & letzte Gewichte
- Ziele (VO₂max, Kraft, Fettverbrennung, Technik)
- Verletzungen & Einschränkungen
- verfügbare Geräte

**Niemals stumpf zufällig — immer intelligent entschieden.**

---

## Features

- 🔄 Automatische WOD-Generierung (Mo/Mi/Fr 05:00, bereitgestellt So/Di/Do 17:00)
- 📊 Readiness-Tracking (HRV, Schlaf, Muskelkater, Motivation)
- 🏋️ Gewichts-Progression je Übung
- 📁 Vollständige Trainingshistorie
- 📄 PDF-Export (Box-Whiteboard Design + QR-Codes)
- 🔔 Push-Benachrichtigungen
- 📚 Strukturierte Übungsdatenbank mit Videos & Skalierungen

---

## Trainingslogik

```
Readiness Score
    ↓
Template-Auswahl (Standard / Kraft / Engine / Recovery)
    ↓
Block-Aufbau (Warm-up → Strength → WOD → Finisher → Cooldown)
    ↓
Übungsauswahl (History-Check, Muskelgruppen-Rotation)
    ↓
Gewichts-Berechnung (letzte Performance + Progression)
    ↓
WOD-Output (App + PDF)
```

### Anpassungsregeln
| Situation | Reaktion |
|-----------|----------|
| HRV niedrig / erschöpft | Intensität ↓, Technik-Fokus |
| Übung zu schwer | Gewicht ↓, Skalierung |
| Übung zu leicht | Gewicht ↑ +2.5–5kg, komplexere Variante |
| Schmerzen | betroffene Bewegungen gesperrt, Ersatz |
| Gute Leistung | Progressive Steigerung, kürzere Pausen |

---

## Trainingsblöcke (flexibles System)

Jeder Block ist konfigurierbar: Name, Dauer, Intensität, Ziel, Pflicht/Optional.

### Templates
- **Standard WOD** (45–60 Min): Warm-up → Strength → Main WOD → [Finisher] → Cooldown
- **Krafttag**: Warm-up → Heavy Strength → Assistance → kurzer Metcon
- **Engine / VO₂max**: Warm-up → Intervalle → Core → Cooldown
- **Recovery**: Mobility → Technik → leichtes Conditioning

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React Native (iOS + Android) |
| Backend | Node.js + Express |
| Datenbank | PostgreSQL |
| WOD Engine | Regelbasiert + optional ML |
| PDF-Export | Puppeteer / PDFKit |
| Notifications | Firebase Cloud Messaging |

---

## Projektstruktur

```
fitnessapp-crossfit/
├── frontend/          # React Native App
├── backend/           # Node.js API
├── engine/            # WOD-Generator Logik
├── database/          # Schema, Migrations, Seed
└── docs/              # Briefing, API-Docs, Architektur
```

---

## Übungsdatenbank

Jede Übung enthält:
- Kategorie (Strength / Gymnastics / Conditioning / KB / Mobility)
- Schwierigkeit (1–5), Bewegungstyp, Equipment
- Skalierungen (leichter / schwerer), Ersatzübungen
- Empfohlene Gewichte nach Level
- Video-Link, Bild, Technikbeschreibung

---

## Roadmap

- [x] Core WOD-Engine (regelbasiert, deterministisch)
- [x] Übungsdatenbank (Seed mit allen Bewegungsmustern)
- [x] User Readiness Input (manuell + Wearable)
- [x] Post-Workout Tracking + Satz-Analyse (Split-Logik)
- [x] Gewichts-Progression (history-basiert)
- [x] Periodisierung (4-6 Wochen Phasen)
- [x] Fatigue-Management (Decay über 14 Tage)
- [x] Live-Anpassung im Training
- [x] Whiteboard-Ansicht + Tagesform-Screen
- [ ] PDF-Generator
- [ ] Push-Notifications
- [ ] Apple Health / Garmin / Polar Integration (live)
- [ ] VO₂max Tracking
- [ ] Coach-Modus

## Quick Start

```bash
# Engine Tests
cd engine && node test/smoke.js

# Backend
cd backend && npm install && npm start

# Frontend (Expo)
cd frontend && npm install && npm run web
```

Siehe [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) für die Engine-Entscheidungslogik.

---

## Kurzbeschreibung

Ein intelligenter WOD-Generator, der Trainings automatisch erstellt, analysiert und optimiert – basierend auf Leistung, Tagesform und Trainingshistorie – mit Fokus auf Fortschritt, Variation und Effizienz.
