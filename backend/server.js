const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001; // 5001 to avoid conflict with default Expo 8081 or Mac AirPlay 5000

app.use(cors());
app.use(bodyParser.json());

// Basic health check
app.get('/', (req, res) => {
    res.send('Fitness Chatbot Backend is running');
});

// Chat endpoint (Placeholder for Phase 3)
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history } = req.body;

        // TODO: Integrate OpenAI here
        const mockResponse = {
            response: "Echo from server: " + message
        };

        res.json(mockResponse);
    } catch (error) {
        console.error('Error in chat endpoint:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
