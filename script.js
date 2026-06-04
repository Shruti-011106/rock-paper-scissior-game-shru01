// Scores

let userscore = 0;
let computerscore = 0;
let gameStarted = false;

// Elements

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");

const userfscore = document.querySelector("#user-score");
const compfscore = document.querySelector("#comp-score");

const startBtn = document.querySelector("#start-btn");
const restartBtn = document.querySelector("#restart-btn");
const stopBtn = document.querySelector("#stop-btn");

// Computer Choice

const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};

// Draw

const drawgame = () => {
    msg.innerText = "Game Was Draw! Play Again.";
    msg.style.backgroundColor = "skyblue";
    msg.style.color = "black";
};

// Winner

const showwinner = (userwin, userchoice, compchoice) => {

    if (userwin) {

        userscore++;
        userfscore.innerText = userscore;

        msg.innerText =
            `You Win! ${userchoice} beats ${compchoice}`;

        msg.style.backgroundColor = "green";
        msg.style.color = "white";

    } else {

        computerscore++;
        compfscore.innerText = computerscore;

        msg.innerText =
            `You Lose! ${compchoice} beats ${userchoice}`;

        msg.style.backgroundColor = "red";
        msg.style.color = "white";
    }
};

// Game Logic

const playgame = (userchoice) => {

    if (!gameStarted) {
        msg.innerText = "Press Start Button First!";
        msg.style.backgroundColor = "orange";
        msg.style.color = "black";
        return;
    }

    const compchoice = gencompchoice();

    if (userchoice === compchoice) {
        drawgame();
        return;
    }

    let userwin = true;

    if (userchoice === "rock") {
        userwin = compchoice !== "paper";
    }
    else if (userchoice === "paper") {
        userwin = compchoice !== "scissor";
    }
    else {
        userwin = compchoice !== "rock";
    }

    showwinner(userwin, userchoice, compchoice);
};

// Choice Clicks

choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userchoice = choice.getAttribute("id");
        playgame(userchoice);

    });

});

// Start

startBtn.addEventListener("click", () => {

    gameStarted = true;

    msg.innerText = "Game Started! Choose Your Move";
    msg.style.backgroundColor = "green";
    msg.style.color = "white";

});

// Restart

restartBtn.addEventListener("click", () => {

    userscore = 0;
    computerscore = 0;

    userfscore.innerText = userscore;
    compfscore.innerText = computerscore;

    gameStarted = true;

    msg.innerText = "Game Restarted! Play Again";
    msg.style.backgroundColor = "white";
    msg.style.color = "#081b31";

});

// Stop

stopBtn.addEventListener("click", () => {

    gameStarted = false;

    msg.innerText = "Game Stopped!";
    msg.style.backgroundColor = "red";
    msg.style.color = "white";

});