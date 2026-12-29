# Crew · كرو

Gym and sports buddy app for Saudi Arabia, built from the approved **V12 design** (canvas: "V12 · Every screen").
One codebase for **iOS and Android** with Expo (React Native + TypeScript). English and Arabic (white Saudi dialect), light and dark mode, full right-to-left layout.

## Run it

```bash
cd crew-app
npm install          # first time creates package-lock.json
npm run check        # lines every Expo package up with SDK 58 (say yes to fixes)
npm run phone        # QR code for Expo Go on your phone
```

## Build the apps

```bash
npx eas-cli login
npx eas-cli build --platform android --profile preview      # installable APK
npx eas-cli build --platform ios --profile production       # needs your Apple Developer account
npx eas-cli submit --platform ios --latest                  # send to TestFlight
```

## Screens (43, every button wired)

| Area | Routes |
|---|---|
| Onboarding | `welcome` (language switch) → `phone` → `otp` → `safety` (gender + selfie) → `setup` → `schedule` · `legal` |
| Tabs | `home`, `feed`, `find`, `profile` + the black **Create** circle → `action` sheet |
| Home | `streak`, `crew`, `alerts`, `split`, `newsplit` |
| Feed | `story`, `comments` (sheet), `newpost`, `inbox` (buddies · crews · requests), `chat` |
| Find | `search`, `qr` (real QR + camera scan), `match`, `buddy`, `report` (sheet) |
| Sports | `sports` (all 11 photo panels) → `sportlist` → `session` → `booked` → `done` · `create`, `time` (sheet), `venue` |
| Account | `edit`, `mysessions`, `settings`, `privacy`, `blocked`, `problem`, `delete` (sheet) |

## How text never gets clipped (the old Android bug)

- Every pill, chip and button is sized by **padding**, never a fixed height.
- Arabic uses **Baloo Bhaijaan 2** (English: Nunito) with taller lines and no tightened letter spacing; iPhone uses its own rounded system font (`src/kit.tsx → useType`).
- Inside a right-to-left view, phones swap `textAlign` left/right. Use the `T` component from `src/kit.tsx`, never a raw `textAlign`.
- Arabic flips the whole layout with the `direction` style, so it switches instantly without restarting; back/next arrows mirror; phone numbers, codes and scores stay left-to-right.

## Code map

```
app/            one file per screen (expo-router)
src/kit.tsx     design system: T, Screen, Go, Chip, Seg, Sheet, Who, Pick…
src/cro.tsx     the living characters; their moves are native vector animations written in croMotion.js
src/s/          the screens, one file per area
src/theme.ts    light/dark colours, lime glow
src/store.ts    app state saved on the phone (zustand + AsyncStorage) and useL() for EN/AR text
src/data.ts     sample people, sessions, chats — replace with the backend
src/icons.tsx   line icons and sport icons
assets/sports/  the sport photos
```

## Not built yet (needs a backend)

- Real SMS codes (any 4 digits pass), accounts, matching and chat sync — all data is local sample data in `src/data.ts`.
- Reports, voice notes, reminders and friend codes. `PREVIEW` in `src/store.ts` is on until there is a server, and makes the app say so. `SUPPORT` there is the support email, still empty (`TODO(backend)` in `src/s/me.tsx`).
- The app icon and splash still use the old blue artwork.
