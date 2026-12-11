const express = require("express");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

dotenv.config();

const app = express();
const PORT = 8080;

// API KEY CHECK
if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is missing in .env file");
    process.exit(1);
}

// Gemini Configuration
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});
const MODEL = "gemini-3.5-flash-lite";

// Middleware
app.use(express.json());
app.use(express.static("public"));

// ======================================
// HOME ROUTE
// ======================================

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// ======================================
// TEST GEMINI API
// ======================================

app.get("/test-gemini", async (req, res) => {
    try {
        const response = await ai.models.generateContent({
            model: MODEL,
            contents: "Say Hello Vashu! Gemini AI is working."
        });

        res.json({
            success: true,
            message: response.text
        });

    } catch (error) {
        console.error("Gemini Test Error:", error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ======================================
// COMMON AI FUNCTION
// ======================================

async function generateAI(prompt) {

    const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt
    });

    return response.text;
}

// ======================================
// GRAMMAR CHECK
// ======================================

app.post("/api/grammar", async (req, res) => {

    try {

        const { sentence } = req.body;

        if (!sentence || !sentence.trim()) {
            return res.status(400).json({
                error: "Please enter a sentence!"
            });
        }

        const result = await generateAI(`
            Correct the grammar of this sentence.

            Return only the corrected sentence.
            Do not explain anything.

            Sentence: ${sentence}
        `);

        res.json({
            correctedSentence: result
        });

    } catch (error) {

        console.error("Grammar Error:", error);

        res.status(500).json({
            error: error.message
        });
    }
});

// ======================================
// SENTENCE IMPROVEMENT
// ======================================

app.post("/api/improve", async (req, res) => {

    try {

        const { sentence } = req.body;

        if (!sentence || !sentence.trim()) {
            return res.status(400).json({
                error: "Please enter a sentence!"
            });
        }

        const result = await generateAI(`
            Improve this sentence.

            Make it clear, natural and professional.

            Return only the improved sentence.

            Sentence: ${sentence}
        `);

        res.json({
            improvedSentence: result
        });

    } catch (error) {

        console.error("Improvement Error:", error);

        res.status(500).json({
            error: error.message
        });
    }
});

// ======================================
// WORD SUGGESTIONS
// ======================================

app.post("/api/suggestions", async (req, res) => {

    try {

        const { sentence, targetWord } = req.body;

        if (!sentence || !sentence.trim()) {
            return res.status(400).json({
                error: "Please enter a sentence!"
            });
        }

        if (!targetWord || !targetWord.trim()) {
            return res.status(400).json({
                error: "Please enter a target word!"
            });
        }

        const result = await generateAI(`
            Suggest 5 synonyms for this word
            according to the sentence context.

            Return a numbered list with meanings.

            Sentence: ${sentence}

            Target Word: ${targetWord}
        `);

        res.json({
            suggestions: result
        });

    } catch (error) {

        console.error("Suggestions Error:", error);

        res.status(500).json({
            error: error.message
        });
    }
});

// ======================================
// SERVER
// ======================================

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});