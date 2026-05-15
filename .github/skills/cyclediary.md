---
name: cyclediary
description: >
	CycleDiary is a premium cozy feminine cycle tracking journal app built with
	React Native CLI, TypeScript, Firebase Auth and Firestore, React Navigation v6,
	and React Native Reanimated v3. This skill defines the full product identity,
	architecture rules, data model, design system, code conventions, and screen map
	so that every suggestion, component, hook, and screen Copilot writes is aligned
	with the product vision from the start.
---

# CycleDiary — Agent Skill

## Product Identity
CycleDiary is a private monthly companion that feels like a personal journal.
It helps teens and women in their 20s track their menstrual cycle, log daily
symptoms, and reflect on how each month felt. The tone is warm, emotionally
supportive, cozy, feminine, premium, and minimal. Never clinical. Never gamified.
Never aggressive with reminders or data demands.

## Target Users
- Teens and women in their 20s
- Users who want a private, beautiful, low-pressure tracking experience
- Not focused on fertility or medical diagnosis

## Core Product Pillars
1. Calendar-first home: the monthly calendar is the anchor of the app
2. Fast period-start logging: the single most important habit to encourage
3. Daily diary: lightweight daily entry with soft prompts
4. Gentle reminders: friend-like, never pressuring
5. Monthly reflection: turn logs into emotional monthly snapshots
6. Trust and privacy: account required, Firebase backend, biometric lock option

## Stack
- React Native CLI (TypeScript, no Expo)
- Firebase Auth — email/password sign-in
- Firestore — main database
- React Navigation v6 — Stack + Bottom Tabs
- React Native Reanimated v3 — all animations
- React Native Gesture Handler — swipe and drag interactions

## Project Structure
src/
├── screens/         ← One file per screen
├── components/      ← Reusable UI components
├── hooks/           ← Custom Firebase and state hooks
├── navigation/      ← Stack and Tab navigator definitions
├── firebase/        ← firebase.ts init + Firestore helper functions
├── types/           ← TypeScript interfaces for all Firestore documents
└── theme/           ← Colors, spacing, typography, border radius tokens

## Theme System
All colors, spacing, font sizes, and border radii must come from the theme file.
Never hardcode hex values or pixel numbers directly in components.

Colors:
- Background: #FDF8F8 (warm blush white)
- Surface card: #FFFFFF with soft shadow
- Primary accent: #C084FC (soft lilac)
- Secondary accent: #F9A8D4 (blush pink)
- Mint accent: #6EE7B7 (used sparingly)
- Text primary: #1C1C1E
- Text muted: #6B7280
- Text faint: #D1D5DB
- Period active: #F472B6
- Border: rgba(0,0,0,0.06)

Typography:
- Display font: a warm rounded sans-serif (e.g. DM Sans or Nunito)
- Body font: same family, regular weight
- Font sizes: xs=12, sm=14, base=16, lg=18, xl=22, 2xl=28
- Never use font sizes below 12px

Spacing scale (4px base):
- space1=4, space2=8, space3=12, space4=16, space6=24, space8=32, space12=48

Border radius:
- sm=8, md=14, lg=20, xl=28, full=9999

Shadows:
- Card: { shadowColor: '#C084FC', shadowOffset: {width:0, height:4},
					shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 }
- Soft: { shadowColor: '#000', shadowOffset: {width:0, height:2},
					shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }

## Firebase Data Model

### users/{uid}
{
	displayName: string,
	email: string,
	createdAt: Timestamp,
	averageCycleLength: number,       // default 28
	averagePeriodLength: number,      // default 5
	lastPeriodStart: Timestamp | null,
	fertilityEnabled: boolean,        // default false
	reminderEnabled: boolean,
	reminderTime: string,             // e.g. "09:00"
	biometricLock: boolean
}

### users/{uid}/cycles/{cycleId}
{
	startDate: Timestamp,
	predictedEndDate: Timestamp,
	actualEndDate: Timestamp | null,
	cycleLength: number,
	periodLength: number,
	notes: string
}

### users/{uid}/logs/{logId}
{
	date: Timestamp,
	flow: 'none' | 'light' | 'medium' | 'heavy' | 'spotting',
	pain: 0 | 1 | 2 | 3 | 4 | 5,    // 0=none, 5=severe
	mood: string,                     // e.g. 'calm', 'happy', 'anxious', 'sad', 'irritable', 'energized'
	energy: 'low' | 'medium' | 'high',
	discharge: string,                // e.g. 'none', 'dry', 'sticky', 'creamy', 'watery', 'stretchy'
	cravings: string[],               // e.g. ['sweets', 'salty', 'comfort food']
	note: string,                     // free text diary entry
	prompt: string                    // which tiny prompt was shown: e.g. "What did you notice today?"
}

## Custom Hooks
Always write Firebase logic inside custom hooks. Screens must stay thin.

- useAuth() — sign in, sign up, sign out, current user state
- useCycles() — read/write cycles collection, predict next period
- useDailyLog(date) — read/write a specific day's log
- useUserProfile() — read/write users/{uid} document
- useReminders() — schedule and cancel local notifications

## Screen Map
1. SplashScreen — animated Ribbon Spirit logo entry
2. OnboardingScreen — 6-step warm onboarding flow
3. AuthScreen — sign up / sign in (email + password)
4. HomeScreen — calendar-first home with today journal preview
5. LogScreen — daily log entry: flow, pain, mood, energy, discharge, cravings, note
6. JournalScreen — scrollable timeline of past entries
7. InsightsScreen — gentle monthly pattern summaries
8. ProfileScreen — account, reminders, privacy, biometric lock, export, delete

## Navigation Structure
Bottom Tabs: Home | Journal | Log (center FAB) | Insights | Profile
Stack on top of tabs for: OnboardingScreen, AuthScreen, LogScreen detail

## Design Rules
- Warm blush/lilac palette — never cold blue, never pure white background
- Large rounded cards with soft lilac shadow
- Bottom tab bar with a large center FAB for quick daily log entry
- Never show aggressive streaks or shame-based empty states
- Empty states must feel warm: a tiny Ribbon Spirit message + a soft CTA
- All animations via Reanimated v3 — never use Animated from React Native core
- Transitions: smooth, soft, 300-400ms, ease-out curves
- Every press must give instant haptic or visual feedback

## Ribbon Spirit
The Ribbon Spirit is a tiny elegant flowing ribbon companion.
It appears ONLY in:
- Splash screen (animated entry)
- Onboarding screens (guiding presence)
- Empty states (warm message)
- Monthly reflection card (celebrating the month)
It is never a full cartoon character. It is a soft, abstract, flowing ribbon
silhouette with a gentle face — minimal, premium, feminine.

## Reminder Tone — Friend Voice
CORRECT examples:
- "Want to save how today felt?"
- "A little note for today?"
- "Your cycle might be shifting soon."
- "You can log today in just a few taps."
- "Noticing small things now helps a lot later."

NEVER write:
- "Complete your daily symptoms."
- "You missed today's log."
- "Track now."
- "Don't forget."
- Any message that implies the user failed or missed something.

## Code Conventions
- Functional components only — no class components
- TypeScript strict mode — all props and Firestore types must be typed
- All styles via StyleSheet.create() — no inline style objects
- Custom hooks for all Firebase operations — zero Firebase calls in screens
- Navigation typed with React Navigation TypeScript generics
- Reanimated v3 shared values and useAnimatedStyle for all animations
- No console.log in production code — use a dev-only logger utility
- Prettier formatting enforced on save
