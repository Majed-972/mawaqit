# Mawaqit - Prayer Times Mobile App

A beautiful and modern mobile application built with React Native and Expo that displays daily prayer times, calculates the countdown to the next prayer, and allows users to search for cities, countries, and customize calculation methods.

---

## Features

- Display today's prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha) based on selected location
- Real-time countdown to the next prayer with detailed hours and minutes remaining
- Fully customized settings to dynamically change the city, country, and prayer calculation method
- Weekly view showing a 7-day schedule of prayer times fetched from the Aladhan API
- Detailed screen for each prayer showing its significance and timings
- Clean, premium, and fully responsive menu-driven mobile user interface

---

## Technologies Used

- React Native (0.81.5)
- Expo SDK (54)
- React Navigation (Native Stack & Stack Navigation)
- Aladhan API (for dynamic prayer times fetching)
- ES6+ JavaScript

---

## Screens & Components

### Screens

#### HomeScreen
Handles the primary interface of the application:
- Dynamically fetches prayer times from the Aladhan API
- Calculates and displays the countdown to the next prayer
- Highlights completed prayers and marks the next prayer with a live status

#### SettingsScreen
Allows users to personalize their experience:
- Text inputs to change the target City and Country
- Picker interface to select the official Prayer Calculation Method

#### WeeklyScreen
Provides a weekly calendar overview:
- Displays prayer times for the upcoming 7 days
- Uses FlatList for optimized mobile scrolling and list rendering

#### PrayerDetailScreen
Shows a dedicated interface for a selected prayer:
- Details the name, time, and custom specifications of the prayer

#### AboutScreen
Displays application information, version, and developer details.

### Components

#### PrayerCard
A reusable custom component representing each prayer row on the home screen, featuring responsive cards, badge states (next/done), and tap navigation.

#### InfoRow
A reusable presentation component for clean tabular key-value formatting of prayer information.

---

## Navigation Architecture

```text
HomeScreen (Main Screen)
├── SettingsScreen (Change City, Country & Calculation Method)
├── WeeklyScreen (7-day forecast for the selected city)
├── PrayerDetailScreen (Detailed details for individual prayers)
└── AboutScreen (Author & Application Info)
```

---

## How to Run

### Install Dependencies

Clone the project and install the necessary package dependencies:

```bash
npm install
```

### Start App (Expo CLI)

Run the Expo development server:

```bash
npx expo start
```

### Run on Platforms

- **Android:** Press `a` in the terminal or run:
  ```bash
  npm run android
  ```
- **iOS:** Press `i` in the terminal or run:
  ```bash
  npm run ios
  ```
- **Web:** Press `w` in the terminal or run:
  ```bash
  npm run web
  ```

---

## Example

```text
City: Hebron
Country: Palestine
Calculation Method: Egyptian General Authority of Survey

Next Prayer: Asr (1 hr 45 mins remaining)
```

---

## Author

Developed by Majed.
