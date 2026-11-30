# Crew (working name) · كرو

The gym buddy app for Saudi Arabia, built from the **Refined v3** design: electric blue, lime, bold type, sport tiles, tickets and Slide to Yalla.
One codebase for iOS and Android, made with Expo (React Native + TypeScript). English and Arabic, with full right-to-left layout.

## Run it

```bash
npm install
npm run setup      # installs the Expo-matched versions of every native package
npm run web        # preview in the browser
npm run phone      # QR code for Expo Go on your phone (tunnel mode)
```

## What is in the app

| Area | Screens |
|---|---|
| Onboarding | Welcome (language switch), phone + 4-digit code (or log in), safety selfie + gender, name + gym, sports + level, days + time |
| Tabs | Home, Crews "tonight", Sessions (for you / joined / hosting), Profile |
| Core loop | Session ticket → **Slide to Yalla** → Live session → Done (time, streak, points, rate your buddy) |
| Extras | Create session, crew chat, split-a-tub (claim a share, pay at pickup), notifications, connect by code |
| Safety | Member profile with block and report, report flow, blocked list, same-gender matching always on |
| Account | Settings, language, privacy policy, terms, contact support, log out, **delete account** |

Language follows the phone on first launch and can be changed on the welcome screen or in Settings. Arabic uses IBM Plex Sans Arabic.
All translations live in `src/i18n/ar.ts` (the English text is the key).

## Code map

```
app/                 screens (one file per route)
  (onboarding)/      welcome, phone, verify (selfie), setup
  (tabs)/            home, crews, sessions, profile
  session/[id] live/[id] done/[id] chat/[id] member/[id]
  create split notifications settings connect report blocked legal
src/i18n/            translation function + Arabic strings
src/content/legal.ts privacy policy and terms (EN + AR)
src/theme/           colours, fonts, sports
src/components/      UI kit, Slide to Yalla, tab bar, language switch
src/data/api.ts      the only place that talks to a server (demo for now)
src/store/useApp.ts  app state, saved on the phone
src/config.ts        version and support email
```

## Before you submit to the App Store

1. **Backend.** `src/data/api.ts` still returns demo data. Apple rejects apps whose content is fake, so connect real accounts, SMS codes, sessions, chat, reports and account deletion (Supabase fits well).
2. **Support email.** Set `SUPPORT_EMAIL` in `src/config.ts`.
3. **Privacy policy URL.** Host the text from `src/content/legal.ts` on a public web page; App Store Connect asks for the link. Have it reviewed.
4. **Apple Developer Program** ($99/year) in your own name or company, then create the app in App Store Connect with bundle ID `app.crew.mobile`.
5. **Review login.** Give Apple a test phone number and fixed code in the review notes, because reviewers cannot get a Saudi SMS.
6. **Build and submit:**
   ```bash
   npm install -g eas-cli
   eas login
   npm run build:ios      # builds in the cloud, no Mac needed
   npm run submit:ios     # sends it to App Store Connect / TestFlight
   ```
7. **Store listing:** screenshots (6.7" and 6.5"), description in English and Arabic, the age rating questionnaire (members chat, with reporting and blocking), privacy "nutrition label" (phone number, name, photo, user content).
