const sentences = [
    "The quick brown fox jumps over the lazy dog",
    "JavaScript is a powerful programming language",
    "Practice makes a person perfect",
    "Coding is fun when you understand it",
    "Always keep learning new things"
];

let time = 60;
let timer;
let started = false;

function startTest() {
    if (started) return;

    started = true;

    const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
    document.getElementById("sentence").innerText = randomSentence;

    timer = setInterval(() => {
        time--;
        document.getElementById("time").innerText = time;

        if (time === 0) {
            clearInterval(timer);
            calculateResult();
        }
    }, 1000);
}

function calculateResult() {
    const inputText = document.getElementById("input").value;
    const sentence = document.getElementById("sentence").innerText;

    const wordsTyped = inputText.trim().split(" ").length;
    const wpm = wordsTyped;

    document.getElementById("wpm").innerText = wpm;

    let correctChars = 0;

    for (let i = 0; i < inputText.length; i++) {
        if (inputText[i] === sentence[i]) {
            correctChars++;
        }
    }

    const accuracy = ((correctChars / sentence.length) * 100).toFixed(2);
    document.getElementById("accuracy").innerText = accuracy;
}

function resetTest() {
    clearInterval(timer);
    time = 60;
    started = false;

    document.getElementById("time").innerText = time;
    document.getElementById("wpm").innerText = 0;
    document.getElementById("accuracy").innerText = 0;
    document.getElementById("input").value = "";
    document.getElementById("sentence").innerText = "";
}