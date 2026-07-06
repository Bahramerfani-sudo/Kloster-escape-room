# 🕯️ Das Siegel des Schweigens
Ein interaktiver Escape Room zum Klosterleben im Mittelalter – als Web-App.

## Live spielen
Nach der Veröffentlichung über GitHub Pages (siehe unten) ist das Spiel erreichbar unter:

```
https://<DEIN-GITHUB-NAME>.github.io/<REPO-NAME>/
```

## Repo auf GitHub anlegen (einmalig)

1. Auf [github.com](https://github.com) einloggen → oben rechts **+** → **New repository**.
2. Repo-Namen vergeben, z. B. `kloster-escape-room`, auf **Public** stellen, **Create repository** klicken.
3. Diese drei Dateien (`index.html`, `style.css`, `script.js`) sowie diese `README.md` in den neuen Ordner legen.

### Option A – ganz ohne Kommandozeile (schnellster Weg)
Auf der neuen Repo-Seite auf **„uploading an existing file"** klicken, alle vier Dateien per Drag & Drop hochladen, unten **Commit changes** klicken.

### Option B – mit Git auf der Kommandozeile
```bash
cd kloster-github
git init
git add .
git commit -m "Kloster Escape Room"
git branch -M main
git remote add origin https://github.com/<DEIN-GITHUB-NAME>/<REPO-NAME>.git
git push -u origin main
```

## GitHub Pages aktivieren (macht daraus eine echte, klickbare Webseite)

1. Im Repo oben auf **Settings** klicken.
2. Im linken Menü **Pages** auswählen.
3. Unter **Build and deployment** → **Source**: `Deploy from a branch` wählen.
4. Unter **Branch**: `main` und Ordner `/ (root)` auswählen → **Save**.
5. Nach ca. 1 Minute erscheint oben ein grüner Kasten mit dem Live-Link (`https://<name>.github.io/<repo>/`).

Diesen Link könnt ihr direkt auf Tablets/Laptops im Klassenzimmer öffnen – keine Installation, kein Server nötig.

## Dateien im Repo

| Datei | Zweck |
|---|---|
| `index.html` | Struktur & Inhalte aller Rätsel-Screens |
| `style.css` | Gesamtes Design (Pergament-Look, Farben, Layout) |
| `script.js` | Spiellogik: Timer, Rätsel-Prüfung, Hinweise, Rangliste |

## Anpassen

- **Rätselinhalte ändern:** Texte direkt in `index.html` bearbeiten.
- **Lösungswörter ändern:** in `script.js` ganz oben bei `horenData`, in `checkAnswer2()` (`HORTUS`) und `checkAnswer4()` (`PAX ET VERITAS`).
- **Strafzeiten ändern:** `HINT_PENALTY` und `WRONG_PENALTY` (in Sekunden) oben in `script.js`.
- **Design/Farben ändern:** die CSS-Variablen ganz oben in `style.css` (`--wine`, `--gold`, `--parchment` …).

## Hinweis zur Rangliste

Die Rangliste wird nur im Browser-Speicher des jeweiligen Geräts gehalten und ist beim Neuladen der Seite wieder leer. Für ein einzelnes Klassenzimmer-Gerät (Team für Team spielt nacheinander) reicht das völlig aus. Für eine dauerhafte, geräteübergreifende Rangliste wäre ein kleines Backend (z. B. Firebase oder ein Google-Sheet-Import) nötig – bei Bedarf gerne als Erweiterung.
