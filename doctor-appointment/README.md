# Doctor Appointment Booking (Attractive UI) — React Native + Expo

An **offline-first** doctor appointment app with a polished UI built using **React Native Paper**.

## Highlights
- 🎨 Modern design (Paper components, cards, chips, FAB)
- 🔍 Search doctors by name/specialization
- 👤 Demo auth (email/password) using AsyncStorage (no backend)
- 📅 Book appointments with date & time
- 🗓️ View & cancel appointments
- ⚛️ React Navigation (Stack), Expo ready

## Run locally
```bash
npm install
npx expo start
```
Open with **Expo Go** on your phone (scan QR).

## Structure
- `App.js` — Paper theme + navigation
- `src/theme/theme.js` — Colors & radius
- `src/screens/` — All screens (Login, Signup, Home, Details, Booking, Appointments)
- `src/components/DoctorCard.js` — Nice card for doctors
- `src/services/storage.js` — AsyncStorage auth & appointments
- `src/data/doctors.js` — Doctor seed data
