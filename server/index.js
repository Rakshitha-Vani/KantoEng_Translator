const express = require('express');
const cors = require('cors');
const { translate } = require('@vitalets/google-translate-api');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main translation endpoint
app.post('/api/translate', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }

    try {
        // Translating from Kannada (kn) to English (en)
        const result = await translate(text, { from: 'kn', to: 'en' });
        
        res.json({
            original: text,
            translated: result.text,
            from: result.from.language.iso,
            to: 'en'
        });
    } catch (error) {
        console.error('Translation error:', error);
        res.status(500).json({ error: 'Translation failed', details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
