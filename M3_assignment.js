// Larger or smaller?

let firstNumber =  parseInt(prompt("Enter the first number:"), 10);
let secondNumber = parseInt(prompt("Enter the second number:"), 10);

if (firstNumber > secondNumber) {
    document.write("The larger number is: " + firstNumber);
} else if (secondNumber > firstNumber) {
    document.write("The larger number is: " + secondNumber);
} else {
    document.write("Both numbers are equal.");
}


// Word Translator

let lang = prompt("Enter a language code (es, de, en, fr):");
let language;
let translation;
switch (lang) {
    case "es":
        language = "Spanish";
        translation = "Hola Mundo";
        break;
    case "de":
        language = "German";
        translation = "Hallo Welt";
        break;  
    case "en":
        language = "English";
        translation = "Hello World";
        break;
    case "fr":
        language = "French";
        translation = "Bonjour le monde";
        break;
    default:
        language = "English";
        translation = "Hello World";
}
console.log(`Hello World translated in ${language} is: ${translation}`);

// Coin Flip Game
// If coinFlip < 0.5 then it's heads
// If coinFlip >= 0.5 then it's tails

let coinFlip = Math.random();
let choice = prompt("Heads or Tails");
if (coinFlip < 0.5) {
    // Heads
    if (choice === "Heads") {
        alert("The flip was heads and you chose heads...you win!");
    } else {
        alert("The flip was heads but you chose tails...you lose!");
    }
    } else {
    // Tails
    if (choice === "Tails") {
        alert("The flip was tails and you chose tails...you win!");
    } else {
        alert("The flip was tails but you chose heads...you lose!");
    }
}