# 🕵️‍♂️ Criminal Intent - Crime Reporting App

A React Native mobile application for documenting and managing crime reports with theme customization and local data persistence.

---

## 📱 Features

- **Crime Management**: Create, view, edit, and track crime reports
- **Photo Evidence**: Capture and attach images from device camera roll
- **Theme Customization**: 6 distinct themes with persistent storage
- **Local Data Storage**: All data saved locally on device via AsyncStorage
- **Professional UI**: Clean, modern interface with responsive styling

---

## 🏗️ Architecture Overview

### 🖥️ Screens

#### Home Screen

- FlatList displaying all crime reports
- Crime items show title, date, and a handcuff icon for solved crimes
- Tap to edit or use the `+` button to create a new crime
- Empty state message for new users

#### Crime Detail Screen

- Title, details, date picker, solved checkbox
- Image picker to attach photo evidence
- Save with feedback (success/error messages)
- Form remains open after save for continuous editing

#### Settings Screen

- Choose from 6 color themes with live preview
- Themes persist across app restarts via AsyncStorage

---

## 🔧 Technical Implementation

### Core Technologies

- **React Native**: Cross-platform mobile development
- **Expo**: Simplified development and build process
- **TypeScript**: Enhanced safety and tooling
- **Expo Router**: File-based routing

### Key Packages

- **Navigation**: Expo Router
- **UI & Icons**: Ionicons, MaterialCommunityIcons
- **Forms**: Native date picker, image picker
- **Data**: AsyncStorage for persistence, UUID for unique crime IDs

### State Management

- **Context API**: Global theme and state management
- **Custom Hooks**:
  - `useCrimeForm`: Manages form state and validation
  - `useCrimeList`: Manages crime list with auto-refresh

### Data Flow

- `crimeStorage`: Manages AsyncStorage for crime reports
- `ThemeContext`: Manages and persists theme state
- Client-side validation ensures required fields are filled
- Auto-refresh ensures updated crime data is shown on return

---

## 🎨 Theme System

### Available Themes

- **Light** – Clean and bright (`#FFFFFF`)
- **Dark** – Low-light friendly (`#1A1A1A`)
- **Ocean Blue** – Calm and professional (`#E8F0FE`)
- **Forest Green** – Natural and soothing (`#F1F7ED`)
- **Vintage Sepia** – Warm and classic (`#F9F3DF`)
- **Royal Purple** – Rich and elegant (`#F3E5F5`)

### Theme Features

- Context-based styling throughout app
- Themes stored with AsyncStorage for persistence
- Immediate visual updates on theme change

---

## 📱 User Experience

### Navigation Flow

- **Home**: View crimes
- **+ Button**: Add new crime
- **Tap Item**: Edit existing crime
- **Gear Icon**: Access settings
- **Back**: Navigate back while updating data

### Form Interaction

- Fields preserve state during editing
- Validations ensure all required fields are completed
- Success and error feedback included
- Form stays open after saving

---

## 🔐 Data Security & Storage

- All data stored **locally** via `AsyncStorage`
- **Offline-first** architecture — no external network calls
- Data survives app restarts and updates
- User privacy guaranteed — no external transmission

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Steps

```bash
git clone https://github.com/yourusername/criminal-intent.git
cd criminal-intent
npm install
expo start
```
