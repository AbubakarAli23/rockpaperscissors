rock = document.querySelector("#rock");
paper = document.querySelector("#paper");
scissors = document.querySelector("#scissors");



function getComputerChoice() {
    let choice = Math.random();
    if (choice <= 1 / 3) {
        choice = "rock";
    }
    else if (choice <= 2 / 3) {
        choice = "paper";
    } else {
        choice = "scissors";
    }
    return choice;
}
/*
function getHumanChoice() {
    function rocky() {
        return "rock"
    }

    function papery() {
        return "paper"
    }
    function scissory() {
        return "scissors"
    }
    rock.onclick = rocky;
    paper.onclick = papery;
    scissors.onclick = scissory;
}
    */


let Humanscore = 0;
let computerscore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock" && computerChoice === "paper") {
        alert("You lose! paper beats rock");
        computerscore++;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        alert("You lose! scissors beat paper");
        computerscore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        alert("you lose! rock beats scissors");
        computerscore++;
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        alert("You win! rock beats scissors");
        Humanscore++
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        alert("You win! paper beats rock");
        Humanscore++

    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        alert("you win! scissors beats paper");
        Humanscore++

    } else {
        alert("draw");
    }
    if (Humanscore === 5) {
        alert("human wins");
    }
    if (computerscore === 5) {
        alert("computer wins")
    }
    console.log(`human score=${Humanscore}`);
    console.log(`computer score=${computerscore}`);
}



rock.addEventListener("click", () => playRound("rock", getComputerChoice()));
paper.addEventListener("click", () => playRound("paper", getComputerChoice()));
scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()));

