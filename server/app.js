import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from "mongoose";
import Translation from './models/Translation.js';

dotenv.config()

const app = express();
app.use(cors());

mongoose.connect(
    process.env.MONGODB_URI
)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

app.get('/', async (req, res) => {
    try {
        const { text, source, target } = req.query;

        if (!text || !source || !target) {
            return res.send('');
        }

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

        const response = await fetch(url);
        const json = await response.json();

        const translatedText = json.responseData?.translatedText || 'No translation found';

        await Translation.create({
            sourceText: text,
            translatedText,
            sourceLanguage: source,
            targetLanguage: target
        });     

        res.send(translatedText);

    } catch (error) {
        console.log(error);
        res.send('Something went wrong!');
    }
});

app.get('/history', async (req, res) => {
    const history = await Translation
        .find()
        .sort({ createdAt: -1 })
        .limit(4);

    res.json(history);
});

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});