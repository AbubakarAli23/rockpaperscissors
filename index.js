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

function getHumanChoice() {
    let mave = prompt("pick a move...");
    let mave1 = mave.toLowerCase();
    return mave1;
}


let Humanscore = 0;
let computerscore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! paper beats rock");
        computerscore++;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose! scissors beat paper");
        computerscore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("you lose! scissors beats paper");
        computerscore++;
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win! rock beats scissors");
        Humanscore++
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! paper beats rock");
        Humanscore++

    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("you win! scissors beats paper");
        Humanscore++

    } else {
        console.log("draw");
    }
}





function playGame() {


    for (i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log(Humanscore);
    console.log(computerscore);
    if (Humanscore > computerscore) {
        console.log("you won!!!");
    }
    else if (Humanscore < computerscore) {
        console.log("computer won!!!");
    } else {
        console.log("DRAW");
    }
}
playGame();