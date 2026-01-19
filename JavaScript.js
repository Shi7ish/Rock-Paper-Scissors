let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const uScore = document.querySelector("#user-score");
const cScore = document.querySelector("#comp-score");

const drawGame = () =>{
    console.log("Its Draw");
    msg.innerText = 'Its Draw';
}

const showWinner = (userWin) =>{
    if(userWin == true){
        userScore++;
        uScore.innerText = userScore;
        msg.innerText = 'You Win !';
        console.log("you win!");
    }
    else{
        compScore++;
        cScore.innerText = compScore;
        msg.innerText = 'You lose !';
        console.log("you lose!");
    }
}

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    const compChoice = getCompChoice();
    console.log("comp choice = ", compChoice);  

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "scissors"){
            userWin = compChoice === "rock" ? false : true;
        }
        else{
            userWin = compChoice === "scissors" ? false : true;
        }
        showWinner(userWin);
    }
}
const getCompChoice = () =>{
    const option = ["rock", "paper", "scissors"];
    const randIDx = Math.floor(Math.random() * 3);
    return option[randIDx];
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})