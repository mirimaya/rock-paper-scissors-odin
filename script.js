//Rock Paper Scissors Game
//Maya Valerio 12/24/26

// Your game will keep track of the players score.
// Create two new variables named humanScore and computerScore in the global scope.
// Initialize those variables with the value of 0.
let humanScore = 0;
let computerScore = 0;
// Create a new function named getComputerChoice.
// Write the code so that getComputerChoice will randomly return one of the following string
// values: "rock", "paper" or "scissors".
let getComputerChoice = () => {
    let randomNumber = Math.floor((Math.random() * 3) + 1); //(random * max) + 1 to remove 0
    let computerChoice = "";
    if(randomNumber == 1) {
        computerChoice = "rock";
    } else if (randomNumber == 2) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    return computerChoice;
};
// Create a new function named getHumanChoice.
// Write the code so that getHumanChoice will return one of the valid choices depending
// on what the user inputs.
let getHumanChoice = () => {
    let humanChoice = prompt("Rock, Paper, or Scissors?");
    return humanChoice;
};
// Create a new function named playRound.
// Define two parameters for playRound: humanChoice and computerChoice.
// Use these two parameters to take the human and computer choices as arguments.
// Make your function's humanChoice parameter case-insensitive so that players can
// input "rock", "ROCK", "Rock", or other variations.
// Write the code for your playRound function to console.log a string value representing
// the round winner, such as: "You lose! Paper beats Rock".
// Increment the humanScore or computerScore variable based on the round winner.
let playRound = (humanChoice, computerChoice) => {
    let lcHumanChoice = humanChoice.toLowerCase();
    if(lcHumanChoice == computerChoice) {
        //handles a tie first
        console.log("This round tied!");
    } else if ((lcHumanChoice == "rock" && computerChoice == "scissors") ||
               (lcHumanChoice == "paper" && computerChoice == "rock") ||
               (lcHumanChoice == "scissors" && computerChoice == "paper")) {
        //handles all 3 scenarios that the human would win
        humanScore++;
        console.log("You win this round!");
    } else {
        //handles any remaining scenario, in which the computer should win
        computerScore++;
        console.log("The computer wins this round!");
    }
};
// Create a new function named playGame.
// Move your playRound function and score variables so that they're declared inside of the
// new playGame function. Play 5 rounds by calling playRound 5 times.
let playGame = () => {
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
    if (humanScore > computerScore) {
        console.log("Your total score was " + humanScore + "! You win!");
    } else if (humanScore < computerScore) {
        console.log("The computer's total score was " + computerScore + "! The computer wins!");
    } else {
        console.log("You and the computer scored " + humanScore + "! It was a tie!");
    }
};

playGame();