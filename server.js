const { GoogleGenAI } = require("@google/genai");
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});
app.use(express.static("public"));
app.use(express.json());
const PORT = 8080;


app.get("/test-gemini", async (req, res) => {
    try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
            contents: "Say Hello Vashu! Gemini AI is connected successfully."
        });

        res.send(response.text);

    } catch (error) {
        console.log(error);
        res.status(500).send("Gemini API Error");
    }
});
app.post("/api/grammar", async (req, res) => {
    try {
        const { sentence } = req.body;

        if (!sentence) {
            return res.status(400).json({
                error: "Please enter a sentence!"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Correct the grammar of this sentence.
            Return only the corrected sentence.
            Do not explain anything.

            Sentence: ${sentence}`
        });

        res.json({
            correctedSentence: response.text
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: "Something went wrong with Gemini AI."
        });
    }
});

// ======================================
// AI Sentence Improvement
// ======================================

app.post("/api/improve", async (req, res) => {
    try {
        const { sentence } = req.body;

        if (!sentence || !sentence.trim()) {
            return res.status(400).json({
                error: "Please enter a sentence!"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `Improve the following sentence to make it clearer and more natural.
            Return only the improved sentence.
            Do not explain anything.

            Sentence: ${sentence}`
        });

        res.json({
            improvedSentence: response.text
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: "Something went wrong with Gemini AI."
        });
    }
});
// ======================================
// AI Word Suggestions
// ======================================

app.post("/api/suggestions", async (req, res) => {

    try {

        const { sentence, targetWord } = req.body;

        if (!sentence || !sentence.trim()) {

            return res.status(400).json({
                error: "Please enter a sentence!"
            });

        }

        const response = await ai.models.generateContent({

            model: "gemini-3.5-flash-lite",

            contents: `Suggest 5 synonyms for the given word based on the sentence context.

            Return only a numbered list of words with their meanings.
            Do not explain anything else.

            Sentence: ${sentence}

            Target Word: ${targetWord || "Suggest important words from the sentence"}`

        });

        res.json({
            suggestions: response.text
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Something went wrong with Gemini AI."
        });

    }

});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});