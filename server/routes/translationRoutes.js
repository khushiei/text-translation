import Translation from "./models/Translation.js";

await Translation.create({
    sourceText: text,
    translatedText,
    sourceLanguage: source,
    targetLanguage: target
});