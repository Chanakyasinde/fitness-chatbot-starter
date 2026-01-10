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
        res.status(500).json({ error: 'Failed to generate response from AI' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
