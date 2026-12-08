// DOM Selection
let sentence = document.querySelector("#sentence");

let wordInput = document.querySelector("#targetword");

let buttons = document.querySelectorAll("button");

let frequencyContent = document.querySelector("#frequencyContent");

let wordCloudContent = document.querySelector("#WordCloudContent");

// Console Testing
console.log(sentence);
console.log(wordInput);
console.log(buttons);

// Analyze Button Selection
let analyzeBtn = document.querySelector("#analyzeBtn");

// Event Listener


analyzeBtn.addEventListener("click", function () {
         // Empty Input Validation
    if (sentence.value.trim() === "" || wordInput.value.trim() === "") {
        alert("Please enter sentence and target word!");
        return;
    }
    let text = sentence.value.toLowerCase().trim();

    let target = wordInput.value.toLowerCase().trim();

    let words = text.replace(/[.,!?]/g, "").split(/\s+/).filter(Boolean);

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
    wordCloudContent.innerHTML = "";

    for (let word in frequency) {

        wordCloudContent.innerHTML += `
        <p>${word} : ${frequency[word]}</p>
    `;

    }
});