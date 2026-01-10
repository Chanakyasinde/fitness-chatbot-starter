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
- **Simulation Mode**: Toggle personalities and stages directly in the Chat UI.

## 🛠 Tech Stack

- **Frontend**: React Native (Expo) - Managed Workflow
- **Backend**: Node.js + Express
- **AI**: OpenAI Chat Completion API (`gpt-3.5-turbo`)

## 🏗 Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   cd backend && npm install && cd ..
   ```

2. **Environment Variables**:
   - Rename `backend/.env.example` to `backend/.env` (if exists) or create it.
   - Add your OpenAI Key: `OPENAI_API_KEY=sk-proj-...`

3. **Run Backend** (Terminal 1):
   ```bash
   cd backend
   node server.js
   ```

4. **Run Frontend** (Terminal 2):
   ```bash
   npx expo start
   ```

## 🧠 Prompt Composition Logic

The backend (`utils/promptBuilder.js`) dynamically constructs the system prompt:

1. **Personality Selection**: Defaults to 'A' if not specified.
2. **Stage Calculation**: Maps `daysUsed` to tone instructions.
3. **Context Injection**:
   ```text
   ### USER PROFILING
   - Personality Type: Goal Finisher
   - App Usage: 10 days (Stage: Veteran)
   
   ### CURRENT CONTEXT
   - Steps: 8500
   - Sleep: 6.5 hrs
   ```
4. **Safety Instructions**: Explicit refusal of medical advice.
