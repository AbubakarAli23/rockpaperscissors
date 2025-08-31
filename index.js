function getComputerChoice() {
    let choice = Math.random();
    console.log(choice)
    if (choice <= 1 / 3) {
        choice = "rock";
    }
    else if (choice <= 2 / 3) {
        choice = "paper";
    } else {
        choice = "scissors";
    }
    console.log(choice);
}
getComputerChoice();