function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);
    return randomNumber;
}

function getHumanChoice() {
    let choice = prompt("What is your choice?");
    choice = String(choice);
    choice = choice.toLowerCase();
    choice = choice.trim();
    switch (choice) {
        case "rock":
            return 0;
        case "paper":
            return 1;
        case "scissors":
            return 2;
    }
    return 3;
}

function calcDecision(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return 2;
    }
    const result = (humanChoice + 2) % 3;
    if (result === computerChoice) {
        return 0;
    }
    return 1;
}

function num2String(number) {
    let string;
    switch (number) {
        case 0:
            string = "rock";
            break;
        case 1:
            string = "paper";
            break;
        case 2:
            string = "scissors";
            break;
    }
    return string;
}

function playRound(humanScore, computerScore) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    while (humanSelection === 3) {
        console.log("Please write rock, paper or scissors!");
        humanSelection = getHumanChoice();
    }
    const result = calcDecision(humanSelection, computerSelection);
    humanSelection = num2String(humanSelection);
    computerSelection = num2String(computerSelection);
    switch (result) {
        case 0:
            humanScore++;
            console.log(`You win! ${humanSelection} beats ${computerSelection} | Human = ${humanScore} - Computer = ${computerScore}`);
            break;
        case 1:
            computerScore++;
            console.log(`You lost! ${computerSelection} beats ${humanSelection} | Human = ${humanScore} - Computer = ${computerScore}`);
            break;
        case 2:
            console.log("Tie!")
            break;
    }
    return [humanScore, computerScore];
}

function playGame() {
    let scores = [0, 0];
    for (let i = 0; i < 5; i++) {
        scores = playRound(scores[0], scores[1]);
    }
    if (scores[0] > scores[1]) {
        console.log(`Human Wins! | Human = ${scores[0]} - Computer = ${scores[1]}`);
    } else if (scores[1] > scores[0]) {
        console.log(`Computer Wins! | Human = ${scores[0]} - Computer = ${scores[1]}`);
    } else {
        console.log(`Tie! | Human = ${scores[0]} - Computer = ${scores[1]}`)
    }
    return 0;
}

playGame();