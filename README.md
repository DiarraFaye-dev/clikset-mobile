# ClikSet

ClikSet est une application de réservation de lavage auto, construite avec [Expo](https://expo.dev) (React Native) et [Expo Router](https://docs.expo.dev/router/introduction/).

L'application cible iOS, Android, et le web (export statique installable comme PWA).

## Démarrer

```bash
npm install
npx expo start
```

Scanne le QR code avec [Expo Go](https://expo.dev/go) (iOS/Android), ou ouvre le mode web directement depuis le terminal.

## Export web (PWA)

```bash
npx expo export -p web
```

Génère un site statique installable dans `dist/`, prêt à être déployé (Vercel, Netlify, EAS Hosting...).

## Build natif (EAS)

```bash
npx eas-cli@latest build --platform android --profile preview
```

Voir [`eas.json`](eas.json) pour les profils de build disponibles.

## Structure

- `src/app/` — écrans (Expo Router, un fichier = une route)
- `src/components/` — composants réutilisables
- `src/constants/` — données et stores locaux (véhicules, réservations, utilisateur courant, tickets archivés...)
- `assets/` — images et icônes
- `public/` — fichiers servis tels quels par l'export web (manifest PWA, icône)

Consulte [`AGENTS.md`](AGENTS.md) pour les conventions du projet.
