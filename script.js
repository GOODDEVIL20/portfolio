// script.js

const typingText = document.querySelector(".typing");

const words = [
    "Frontend Developer",
    "React Developer",
    "Cyberpunk Designer",
    "Creative Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let currentChar = "";

function typeEffect() {

    if (wordIndex < words.length) {

        currentWord = words[wordIndex];
        currentChar = currentWord.slice(0, ++charIndex);

        typingText.textContent = currentChar;

        if (currentChar.length == currentWord.length) {
            wordIndex++;
            charIndex = 0;

            setTimeout(typeEffect, 1000);
        }
        else {
            setTimeout(typeEffect, 120);
        }

    }
    else {
        wordIndex = 0;
        setTimeout(typeEffect, 500);
    }

}

typeEffect();