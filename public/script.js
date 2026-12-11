// ======================================
// DOM Selection
// ======================================

let sentence = document.querySelector("#sentence");

let wordInput = document.querySelector("#targetword");

let buttons = document.querySelectorAll("button");

let frequencyContent = document.querySelector("#frequencyContent");

let wordCloudContent = document.querySelector("#WordCloudContent");

let grammarBtn = document.querySelector("#grammarBtn");

let grammarContent = document.querySelector("#grammarContent");

let analyzeBtn = document.querySelector("#analyzeBtn");

let improveBtn = document.querySelector("#improveBtn");

let improveContent = document.querySelector("#improveContent");

let suggestBtn = document.querySelector("#SuggestBtn");

let suggestionsContent = document.querySelector("#SuggestionsContent");


// ======================================
// THEME SWITCHER
// ======================================

let themeToggle = document.querySelector("#themeToggle");

// Load Saved Theme

let savedTheme = localStorage.getItem("geminiTheme");

// Apply Saved Theme

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

    themeToggle.innerHTML = "☀️ Light Mode";

}

// Theme Toggle Event

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");

    let isDark = document.body.classList.contains("dark-theme");

    if (isDark) {

        themeToggle.innerHTML = "☀️ Light Mode";

        localStorage.setItem("geminiTheme", "dark");

    } else {

        themeToggle.innerHTML = "🌙 Dark Mode";

        localStorage.setItem("geminiTheme", "light");

    }

});


// ======================================
// Console Testing
// ======================================

console.log(sentence);
console.log(wordInput);
console.log(buttons);


// ======================================
// AI Grammar Check - Gemini API
// ======================================

grammarBtn.addEventListener("click", async () => {

    let text = sentence.value.trim();

    if (text === "") {
        alert("Please enter a sentence!");
        return;
    }

    try {

        grammarBtn.innerText = "Checking...";
        grammarBtn.disabled = true;

        let response = await fetch("/api/grammar", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                sentence: text
            })

        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Grammar check failed");
        }

        grammarContent.innerText = data.correctedSentence;

    } catch (error) {

        console.log("Grammar Error:", error);

        grammarContent.innerText = error.message;

    } finally {

        grammarBtn.innerText = "✓ Check Grammar";
        grammarBtn.disabled = false;

    }

});


// ======================================
// Analyze Frequency Event Listener
// ======================================

analyzeBtn.addEventListener("click", function () {

    if (sentence.value.trim() === "" || wordInput.value.trim() === "") {

        alert("Please enter sentence and target word!");

        return;

    }

    let text = sentence.value.toLowerCase().trim();

    let target = wordInput.value.toLowerCase().trim();

    let words = text
        .replace(/[.,!?]/g, "")
        .split(/\s+/)
        .filter(Boolean);


    // Target Word Frequency

    let count = words.filter(function (word) {

        return word === target;

    }).length;

    console.log("Word Frequency:", count);

    frequencyContent.innerHTML = `

        <h3>${target}</h3>

        <p>Word found ${count} times.</p>

    `;


    // All Words Frequency

    let frequency = {};

    words.forEach(function (word) {

        if (frequency[word]) {

            frequency[word]++;

        } else {

            frequency[word] = 1;

        }

    });

    console.log(frequency);


    // Display All Words Frequency

    wordCloudContent.innerHTML = "";

    for (let word in frequency) {

        wordCloudContent.innerHTML += `

            <p>${word} : ${frequency[word]}</p>

        `;

    }

});


// ======================================
// AI Sentence Improvement
// ======================================

improveBtn.addEventListener("click", async () => {

    let text = sentence.value.trim();

    if (text === "") {

        alert("Please enter a sentence!");

        return;

    }

    try {

        improveBtn.innerText = "Improving...";
        improveBtn.disabled = true;

        let response = await fetch("/api/improve", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                sentence: text
            })

        });

        let data = await response.json();

        if (!response.ok) {

            throw new Error(data.error || "Sentence improvement failed");

        }

        improveContent.innerText = data.improvedSentence;

    } catch (error) {

        console.log("Improvement Error:", error);

        improveContent.innerText = error.message;

    } finally {

        improveBtn.innerText = "✨ Improve Sentence";
        improveBtn.disabled = false;

    }

});


// ======================================
// AI Word Suggestions
// ======================================

ssuggestBtn.addEventListener("click", async () => {

    let text = sentence.value.trim();
    let target = wordInput.value.trim();

    if (text === "" || target === "") {
        alert("Please enter sentence and target word!");
        return;
    }

    try {

        suggestBtn.innerText = "Generating...";
        suggestBtn.disabled = true;

        let response = await fetch("/api/suggestions", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                sentence: text,
                targetWord: target
            })

        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Suggestions failed");
        }

        suggestionsContent.innerText = data.suggestions;

    } catch (error) {

        console.error(error);

        suggestionsContent.innerText = error.message;

    } finally {

        suggestBtn.innerText = "✧ Get Suggestions";
        suggestBtn.disabled = false;

    }

});