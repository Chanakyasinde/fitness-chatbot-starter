# AI Implementation & Tools

## 🤖 Core Technology
- **Model**: Google Gemini Pro (`gemini-1.5-flash` or similar via `@google/generative-ai` SDK).
- **Service**: `backend/services/geminiService.js` handles all AI interactions.
- **Context Injection**: RAG-lite (Retrieval Augmented Generation) using localized knowledge chunks.

## 📝 Prompt Engineering Architecture

We use a **Dynamic Prompt Builder** pattern. Is is not a static string; it is constructed at runtime based on four dimensions:

### 1. The Core Persona (User Profiling)
The "System" instruction changes based on the user's selected personality in `app/index.tsx`.
```javascript
const personalities = {
  A: "Encouragement Seeker (Warm, empathetic, cheerleader)",
  B: "Creative Explorer (Playful, variety-focused, curious)",
  C: "Goal Finisher (Direct, disciplined, no-nonsense)"
};
```

### 2. Temporal Adaptation (Usage Stages)
The AI changes its coaching style based on how long the user has been on the platform:
- **0-3 Days (New)**: Focus on onboarding, explaining features, and being highly supportive.
- **4-7 Days (Settled)**: Focus on routine building and moderate accountability.
- **8+ Days (Veteran)**: Focus on optimization, execution, and high accountability.

### 3. Lifestyle Context Injection
Relevant data is injected directly into the prompt to ground the advice in reality:
```text
[CONTEXT]
- Daily Steps: 8,432 (Goal: 10,000)
- Sleep: 6.5 hours (Below target)
- Last Workout: HIIT (High Intensity)
```
*Note: This allows the AI to say things like "Great job on the HIIT, but try to get more than 6.5 hours of sleep tonight for recovery."*

### 4. Knowledge Retrieval (RAG-Lite)
The system checks `backend/data/knowledgeBase.js` for relevant fitness topics based on keywords in the user's message (e.g., "keto", "hypertrophy", "sleep"). If a match is found, verified scientific info is appended to the prompt to ensure accuracy.

## 🔒 Safety & Guardrails
The system prompt includes strict strict instructions to:
1.  **Deny Medical Advice**: "I am not a doctor. Please consult a professional for injuries or prescriptions."
2.  **Maintain Scope**: Redirect non-fitness topics back to wellness.
3.  **Tone Consistency**: Never break character (e.g., a "Goal Finisher" AI won't be overly bubbly).
