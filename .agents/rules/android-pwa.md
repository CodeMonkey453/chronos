---
trigger: model_decision
description: Android-Chrome-PWA-, Gesten-, Safe-Area-, Audio-, CloseWatcher- und LAN-HTTP-Regeln.
---

# Android Chrome & PWA-Standards

- **Schutz gegen Android-Zurück-Wischgeste:** Horizontale Wischflächen (z. B. Briefing-Karten, Fakt/Mythos) erhalten mindestens `20px` Seitenrandabstand und `touch-action: pan-y`. Immer zusätzliche sichtbare Buttons (Weiter/Zurück bzw. Fakt/Mythos) anbieten.
- **Edge-to-Edge & Touch-Ziele:** Fixierte untere Navigation nutzt `padding-bottom: env(safe-area-inset-bottom)` und mindestens `48px × 48px` Touch-Ziele. Kein horizontales Scrollen bei `390×844`.
- **Bottom-Drawers & `CloseWatcher`:** Overlays/Drawers (z. B. KI-Chat) nutzen die `CloseWatcher` API per Feature-Check, damit die Android-Zurück-Taste den Drawer schließt statt die App. Fallback auf `Escape`-Taste.
- **Haptik defensiv:** `navigator.vibrate(...)` nur nach Feature-Check, innerhalb von `try/catch` und nur wenn `profile.preferences.hapticsEnabled === true`.
- **Web-Speech-Grenzen (`de-DE`):** Stimmen über `voiceschanged` plus Timeout laden, lange Texte satzweise in eine Queue legen, Tempo `0.75–1.75×`. Bei Web Speech im UI **nur Start/Stopp und Tempo** zeigen (kein Fortschrittsbalken, kein Pause-Button). Lokale MP3s haben Vorrang.
- **LAN-HTTP-Kompatibilität:** Alle Funktionen müssen auch über unverschlüsseltes `http://<LAN-IP>:<Port>` ohne Fehler laufen (kein ungeschütztes `crypto.randomUUID()`, keine zwingenden Secure-Context-APIs ohne Fallback).
