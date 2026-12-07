# Fotos

Jedes Foto ist in `lib/photos.ts` registriert — mit Herkunft und Lizenz. Bitte
keine Bilder direkt hier ablegen und im Code verlinken, sondern immer über den
Manifest-Eintrag und die `<Photo>`-Komponente einbinden. Nur so bleibt
nachvollziehbar, was wir verwenden dürfen.

## Aktueller Stand

| Datei | Motiv | Herkunft | Lizenz | Im Einsatz |
|---|---|---|---|---|
| `argus-wald-front-*` | ARGUS frontal auf einem Waldweg | Eigenes Material | Eigene Aufnahme | ja |
| `argus-wald-seite-*` | ARGUS schräg auf Waldboden | Eigenes Material | Eigene Aufnahme | ja |
| `wald-hero-*` | Nadelwald mit Bergkulisse | Vom Team bereitgestellt | **ungeprüft** | **nein** |
| `wald-erholung-*` | Wanderer im Laubwald | Vom Team bereitgestellt | **ungeprüft** | **nein** |

> **Die beiden Naturfotos sind aus der Website genommen**, bis ihre Lizenz
> geklärt ist. Der Hero zeigt stattdessen eine selbst gezeichnete Illustration
> (`components/illustrations/NatureScene.tsx`), die rechtlich unbedenklich ist.
> Die Dateien bleiben liegen, damit sie sich jederzeit zurückholen lassen.

### Was zu klären ist

1. Woher stammt die Datei? Intern nachfragen ist meist der schnellste Weg.
2. Rückwärtssuche mit dem Original (Google Lens, TinEye) findet in der Regel
   die Quelle.
3. Je nach Ergebnis: Unsplash/Pexels sind kommerziell nutzbar; Getty, Adobe
   Stock und Shutterstock brauchen eine gekaufte Lizenz; ein Fund aus einer
   Bildersuche oder von einer beliebigen Website ist nicht verwendbar.

Beim Wanderer-Foto kommt hinzu, dass Personen erkennbar sind. Dafür braucht es
zusätzlich zur Bildlizenz deren Einwilligung (Recht am eigenen Bild).

Ist die Lizenz belegt, in `lib/photos.ts` die Herkunft eintragen,
`needsLicenceReview` auf `false` setzen und das Bild wieder einbinden.

## Neue Fotos hinzufügen

Varianten werden vorab erzeugt, damit die Seite statisch bleibt und keinen
Bild-Optimierer zur Laufzeit braucht:

```python
from PIL import Image
im = Image.open("original.jpg").convert("RGB")
ow, oh = im.size
for w in (800, 1200, 1600):
    if w > ow:
        continue
    im.resize((w, round(oh * w / ow)), Image.LANCZOS).save(
        f"public/images/photos/NAME-{w}.webp", "WEBP", quality=82, method=6
    )
```

Danach den Eintrag in `lib/photos.ts` ergänzen (Breiten, Originalmaße, Herkunft)
und den Alt-Text in `lib/i18n.ts` auf Deutsch **und** Englisch hinterlegen.

## Eigenes Material bevorzugen

Langfristiges Ziel laut Briefing ist möglichst viel eigenes Bildmaterial. Die
ARGUS-Aufnahmen sind bereits eigene Fotos — für die Waldmotive der Startseite
wären eigene Aufnahmen eines heimischen Misch- oder Laubwalds die bessere Lösung
als zugekaufte oder fremde Bilder.
