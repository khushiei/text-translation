import mongoose from "mongoose";

const translationSchema = new mongoose.Schema({
    sourceText: String,
    translatedText: String,
    sourceLanguage: String,
    targetLanguage: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model(
    "Translation",
    translationSchema
);