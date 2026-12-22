# GTA VI – Geheimnisse & 100%

Statische, kompakte Übersicht über GTA-VI-Geheimnisse, Sammelobjekte und die 100%-Checkliste.
Kein Build-Schritt: `index.html` direkt im Browser öffnen oder per GitHub Pages ausliefern.

## Dateien

- `data.js` – sämtliche Inhalte (Geheimnisse, Checkliste, Sammelobjekte)
- `app.js` – Rendering, Suche, Tabs, Fortschritt (localStorage)
- `style.css` – Layout
- `index.html` – Seitengerüst

## Neues Geheimnis hinzufügen

Objekt an `secrets` in `data.js` anhängen:

```js
{
    id:       "eindeutige-id",
    title:    "Titel",
    category: "Fremde & Geheimnisse",
    region:   "Ort",
    summary:  "Ein Satz.",
    steps:    [ { text: "Schritt", code: "1234", unsure: true } ],
    rewards:  [ "Belohnung" ],
    lore:     "Kurzer Hintergrund.",
    notes:    [ "Optionaler Hinweis" ],
    sources:  [ { name: "Quelle", url: "https://..." } ]
}
```

`code` und `unsure` sind optional. `unsure: true` = nur eine Quelle oder widersprüchliche Angaben.

## GitHub Pages

Ausgeliefert aus Branch `main`, Verzeichnis `/` (*Settings → Pages*). Jeder Push auf `main` aktualisiert die Seite.
