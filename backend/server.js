const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const { OpenAI } = require('openai');
const { buildSystemPrompt } = require('./utils/promptBuilder');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Basic health check
app.get('/', (req, res) => {
    res.send('Fitness Chatbot Backend is running');
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history, context } = req.body;

        // Generate adaptive system prompt
        const systemPrompt = buildSystemPrompt(context || {});

        const messages = [
            { role: 'system', content: systemPrompt },
            ...(history || []), // Previous messages
            { role: 'user', content: message }
        ];

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: messages,
        });

        const aiResponse = completion.choices[0].message.content;

        res.json({ response: aiResponse });
    } catch (error) {
        console.error('Error in chat endpoint:', error);

        // Fallback Mock Response for Demo purposes (when API Key fails)
        const mockWorkout = `### 🏋️ 3-Day Beginner Workout Plan (Demo)

Here is a structured plan to get you started!

| Day | Focus | Exercises |
| :--- | :--- | :--- |
| **Mon** | Full Body | • Squats: 3x10<br>• Push-ups: 3x8<br>• Plank: 30s |
| **Wed** | Cardio & Core | • Jog/Walk: 20 mins<br>• Crunches: 3x12<br>• Bird-Dog: 3x10 |
| **Fri** | Lower Body | • Lunges: 3x10<br>• Glute Bridges: 3x12<br>• Step-ups: 3x10 |

**Tips:**
*   Stay **hydrated**.
*   Rest on Tue/Thu.
*   *Listen to your body!*

(Note: This is a generated fallback response because the AI quota is exceeded.)`;

        res.json({ response: mockWorkout });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
