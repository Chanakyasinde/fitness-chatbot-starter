# Adaptive Fitness Companion Chatbot

A mobile-first AI-powered fitness chatbot capable of adapting its tone and advice based on user personality, app usage duration, and lifestyle context.

## 🚀 Features

- **Adaptive AI Personality**:
  - **A (Encouragement Seeker)**: Warm, empathetic.
  - **B (Creative Explorer)**: Playful, variety-focused.
  - **C (Goal Finisher)**: Direct, disciplined.
- **Duration-Based Adaptation**:
  - **New (0-3 days)**: Empathetic onboarding.
  - **Settled (4-8 days)**: Friendly nudges.
  - **Veteran (9+ days)**: Execution-focused.
- **Context-Aware**: Injects daily steps, exercise, and sleep data into prompts.
- **Midnight Bloom UI**:
  - Premium **Glassmorphism** design.
  - Fluid **Moti** animations.
  - Custom **Poppins** typography.
  - Deep gradient aesthetics.
- **Secure Authentication**: JWT-based login/signup with secure storage.

## 🛠 Tech Stack

- **Frontend**: React Native (Expo Router)
  - `expo-blur`
  - `moti`
  - `react-native-safe-area-context`
  - `axios`
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **AI**: Google Gemini API (`@google/generative-ai`)

## 🏗 Setup Instructions

1. **Install Dependencies**:
   ```bash
   # Install root/frontend dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install
   cd ..
   ```

2. **Environment Variables**:
   - Create `backend/.env` with the following:
     ```env
     PORT=8000
     MONGODB_URI=your_mongodb_connection_string
     GEMINI_API_KEY=your_gemini_api_key
     JWT_SECRET=your_secret_key
     ```
   - Frontend uses `EXPO_PUBLIC_API_URL` (defaults to http://localhost:8000).

3. **Run Backend** (Terminal 1):
   ```bash
   cd backend
   npm run dev
   ```

4. **Run Frontend** (Terminal 2):
   ```bash
   npx expo start
   ```

## 🧠 Architecture

The app uses a client-server architecture:
- **Frontend**: Handles UI, Auth, and Chat state. Uses Expo Router for file-based navigation.
- **Backend**: Manages User data, Chat logs, and AI interaction.
- **Gemini Service**: Dynamically constructs system prompts based on user profile and lifestyle data.
