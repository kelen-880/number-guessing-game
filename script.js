let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

// Create audio sounds
let winSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-video-game-win-2016.mp3");
let wrongSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-game-show-wrong-answer-buzz-950.mp3");

function checkGuess() {
    const guess = parseInt(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const attemptsDisplay = document.getElementById("attempts");

    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "Enter a number between 1 and 50!";
        message.style.color = "red";
        message.classList.add("animate");
        return;
    }

    attempts++;
    attemptsDisplay.textContent = "Attempts: " + attempts;

    if (guess === secretNumber) {
        message.textContent = "🎉 Correct! You guessed the number!";
        message.style.color = "green";
        message.classList.add("animate");
        winSound.play();

        // Disable guessing + show play again button
        document.getElementById("guessInput").disabled = true;
        document.querySelector("button").disabled = true;
        showRestartButton();
    } else if (guess < secretNumber) {
        message.textContent = "Too low! Try again.";
        message.style.color = "blue";
        wrongSound.play();
    } else {
        message.textContent = "Too high! Try again.";
        message.style.color = "orange";
        wrongSound.play();
    }

    message.classList.add("animate");
    setTimeout(() => message.classList.remove("animate"), 300);
}

function showRestartButton() {
    const btn = document.createElement("button");
    btn.textContent = "Play Again 🔁";
    btn.onclick = restartGame;
    document.body.appendChild(btn);
}

function restartGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById("attempts").textContent = "Attempts: 0";
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").disabled = false;
    document.querySelector("button").disabled = false;
    
    // Remove restart button
    document.body.removeChild(document.body.lastChild);
}
