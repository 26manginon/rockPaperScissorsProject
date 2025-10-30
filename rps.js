//  This is my javascript file for the rock, paper, scissors project

//  Make a random generator that chooses either rock, paper, or scissors with equal odds
//  Make an if statement saying if paper beats rock, rock wins for all other possible instances



let computerChoice = Math.random()


let playerChoice
playerChoice = prompt("Type your choice: rock or paper or scissors");

// if (playerChoice !== ("rock") || ("paper") || ("scissors")){
//     prompt(" CHOICE INVALID Type your choice: rock or paper or scissors");
// }

console.log(`You chose ${playerChoice}`);
if (computerChoice < .33){
    computerChoice = "paper"
    console.log("Computer chose paper");
} else if (computerChoice > .33 && computerChoice < .66){
        computerChoice = "rock"
        console.log("Computer chose rock");
}else if (computerChoice >.66){
        computerChoice = "scissors"
        console.log("Computer chose scissors");
}

if (computerChoice === playerChoice){
    console.log("It's a tie :(");
}else if (computerChoice === "rock" && playerChoice === "paper"){
    console.log("You Win, Paper beats Rock");
} else if (computerChoice === "rock" && playerChoice == "scissors"){
    console.log("Rock beats scissors, you lose");
}else if (computerChoice === "paper" && playerChoice === "scissors"){
    console.log("Scissors beats Paper, you win");
} else if (computerChoice === "paper" && playerChoice === "rock"){
    console.log("Paper beats rock, you lose");
}else if (computerChoice === "scissors" && playerChoice === "rock"){
    console.log("Rock beats scissors, you win");
} else if (computerChoice === "scissors" && playerChoice == "paper"){
    console.log("Scissors beats Paper, you lose");
}




let playerScore = 0 
let computerScore = 0 








