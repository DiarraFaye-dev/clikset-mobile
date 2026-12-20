# ClikSet

ClikSet est une application de réservation de lavage auto, construite avec [Expo](https://expo.dev) (React Native) et [Expo Router](https://docs.expo.dev/router/introduction/).

L'application vit entièrement dans [`mobile/`](mobile/) et cible iOS, Android, et le web (export statique installable comme PWA).

## Démarrer

```bash
cd mobile
npm install
npx expo start
```

Scanne le QR code avec [Expo Go](https://expo.dev/go) (iOS/Android), ou ouvre le mode web directement depuis le terminal.

## Export web (PWA)

```bash
cd mobile
npx expo export -p web
```

Génère un site statique installable dans `mobile/dist/`, prêt à être déployé (Vercel, Netlify, EAS Hosting...).

## Build natif (EAS)

```bash
cd mobile
npx eas-cli@latest build --platform android --profile preview
```

Voir [`mobile/eas.json`](mobile/eas.json) pour les profils de build disponibles.

## Structure

- `mobile/src/app/` — écrans (Expo Router, un fichier = une route)
- `mobile/src/components/` — composants réutilisables
- `mobile/src/constants/` — données et stores locaux (véhicules, réservations, utilisateur courant, tickets archivés...)
- `mobile/assets/` — images et icônes
- `mobile/public/` — fichiers servis tels quels par l'export web (manifest PWA, icône)

Consulte [`mobile/AGENTS.md`](mobile/AGENTS.md) pour les conventions du projet.
