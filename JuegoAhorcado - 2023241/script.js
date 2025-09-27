
const words = [
    "JAVASCRIPT", "PROGRAMACION", "COMPUTADORA", "DESARROLLO", 
    "INTERNET", "NAVEGADOR", "FUNCION", "VARIABLE", "ALGORITMO", 
    "BASE DE DATOS", "FRAMEWORK", "INTERFAZ", "APLICACION", 
    "REPOSITORIO", "DEPURACION", "PROYECTO", "EJECUCION", 
    "CONSOLA", "DOCUMENTACION", "AHORCADO"
];


let selectedWord = "";
let guessedLetters = [];
let wrongAttempts = 0;
let maxAttempts = 7;
let gameOver = false;
let usedLetters = [];

const wordDisplay = document.getElementById("word");
const hangmanDisplay = document.getElementById("hangman");
const keyboardDisplay = document.getElementById("keyboard");
const messageDisplay = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts-left");
const usedLettersDisplay = document.getElementById("used-letters");
const resetButton = document.getElementById("reset-btn");
const hintButton = document.getElementById("hint-btn");


function initGame() {
   
    selectedWord = words[Math.floor(Math.random() * words.length)];
    
    guessedLetters = Array(selectedWord.length).fill("_");
    wrongAttempts = 0;
    gameOver = false;
    usedLetters = [];
    
    
    updateWordDisplay();
    updateHangmanDisplay();
    updateAttemptsDisplay();
    updateUsedLettersDisplay();
    createKeyboard();
    
    
    messageDisplay.textContent = "";
    messageDisplay.className = "message";
    
    
    hintButton.disabled = false;
}


function createKeyboard() {
    keyboardDisplay.innerHTML = "";
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    for (let letter of letters) {
        const button = document.createElement("button");
        button.textContent = letter;
        button.className = "letter-btn";
        button.addEventListener("click", () => handleLetterClick(letter));
        keyboardDisplay.appendChild(button);
    }
}


function handleLetterClick(letter) {
    if (gameOver || usedLetters.includes(letter)) return;
    
    usedLetters.push(letter);
    updateUsedLettersDisplay();
    
    
    const buttons = document.querySelectorAll(".letter-btn");
    buttons.forEach(btn => {
        if (btn.textContent === letter) {
            btn.disabled = true;
        }
    });
    
    
    if (selectedWord.includes(letter)) {
        
        for (let i = 0; i < selectedWord.length; i++) {
            if (selectedWord[i] === letter) {
                guessedLetters[i] = letter;
            }
        }
        updateWordDisplay();
        
        
        if (!guessedLetters.includes("_")) {
            endGame(true);
        }
    } else {
        
        wrongAttempts++;
        updateHangmanDisplay();
        updateAttemptsDisplay();
        
        
        if (wrongAttempts >= maxAttempts) {
            endGame(false);
        }
    }
}


function updateWordDisplay() {
    wordDisplay.textContent = guessedLetters.join(" ");
}


function updateHangmanDisplay() {
    hangmanDisplay.innerHTML = "";
    
    // Dibujar la horca base
    const gallows = document.createElement("div");
    gallows.className = "gallows";
    
    const base = document.createElement("div");
    base.className = "base";
    gallows.appendChild(base);
    
    const post = document.createElement("div");
    post.className = "post";
    gallows.appendChild(post);
    
    const beam = document.createElement("div");
    beam.className = "beam";
    gallows.appendChild(beam);
    
    const rope = document.createElement("div");
    rope.className = "rope";
    gallows.appendChild(rope);
    
    hangmanDisplay.appendChild(gallows);
    
    if (wrongAttempts >= 1) {
        // Cabeza
        const head = document.createElement("div");
        head.className = "head";
        hangmanDisplay.appendChild(head);
    }
    
    if (wrongAttempts >= 2) {
        // Torso
        const body = document.createElement("div");
        body.className = "body";
        hangmanDisplay.appendChild(body);
    }
    
    if (wrongAttempts >= 3) {
        // Brazo izquierdo
        const leftArm = document.createElement("div");
        leftArm.className = "left-arm";
        hangmanDisplay.appendChild(leftArm);
    }
    
    if (wrongAttempts >= 4) {
        // Brazo derecho
        const rightArm = document.createElement("div");
        rightArm.className = "right-arm";
        hangmanDisplay.appendChild(rightArm);
    }
    
    if (wrongAttempts >= 5) {
        // Pierna izquierda
        const leftLeg = document.createElement("div");
        leftLeg.className = "left-leg";
        hangmanDisplay.appendChild(leftLeg);
    }
    
    if (wrongAttempts >= 6) {
        // Pierna derecha
        const rightLeg = document.createElement("div");
        rightLeg.className = "right-leg";
        hangmanDisplay.appendChild(rightLeg);
    }
    
    if (wrongAttempts >= 7) {
        // Cara triste (ojos y boca)
        const face = document.createElement("div");
        face.className = "face";
        
        const leftEye = document.createElement("div");
        leftEye.className = "eye left-eye";
        face.appendChild(leftEye);
        
        const rightEye = document.createElement("div");
        rightEye.className = "eye right-eye";
        face.appendChild(rightEye);
        
        const mouth = document.createElement("div");
        mouth.className = "mouth";
        face.appendChild(mouth);
        
        hangmanDisplay.appendChild(face);
    }
}

function updateAttemptsDisplay() {
    attemptsDisplay.textContent = maxAttempts - wrongAttempts;
}
function updateUsedLettersDisplay() {
    usedLettersDisplay.textContent = usedLetters.join(", ");
}


function endGame(isWin) {
    gameOver = true;
    
    if (isWin) {
        messageDisplay.textContent = `¡Felicidades! Adivinaste la palabra "${selectedWord}" en ${wrongAttempts} intentos fallidos.`;
        messageDisplay.className = "message win";
    } else {
        messageDisplay.textContent = `¡Perdiste! La palabra era "${selectedWord}".`;
        messageDisplay.className = "message lose";
    }
    
    const buttons = document.querySelectorAll(".letter-btn");
    buttons.forEach(btn => {
        btn.disabled = true;
    });
    
    hintButton.disabled = true;
}

function giveHint() {
    if (gameOver || wrongAttempts >= maxAttempts - 1) return;
    
    const availableLetters = [];
    for (let i = 0; i < selectedWord.length; i++) {
        const letter = selectedWord[i];
        if (!guessedLetters.includes(letter) && !availableLetters.includes(letter)) {
            availableLetters.push(letter);
        }
    }
    
    if (availableLetters.length > 0) {
        const hintLetter = availableLetters[Math.floor(Math.random() * availableLetters.length)];
        
        wrongAttempts++;
        updateHangmanDisplay();
        updateAttemptsDisplay();
        
        for (let i = 0; i < selectedWord.length; i++) {
            if (selectedWord[i] === hintLetter) {
                guessedLetters[i] = hintLetter;
            }
        }
        
        if (!usedLetters.includes(hintLetter)) {
            usedLetters.push(hintLetter);
            updateUsedLettersDisplay();
            
            // Deshabilitar el botón de la letra
            const buttons = document.querySelectorAll(".letter-btn");
            buttons.forEach(btn => {
                if (btn.textContent === hintLetter) {
                    btn.disabled = true;
                }
            });
        }
        
        updateWordDisplay();
        
        if (!guessedLetters.includes("_")) {
            endGame(true);
        }
        
        if (wrongAttempts >= maxAttempts) {
            endGame(false);
        }
        
        hintButton.disabled = true;
    }
}

resetButton.addEventListener("click", initGame);
hintButton.addEventListener("click", giveHint);

window.addEventListener("DOMContentLoaded", initGame);