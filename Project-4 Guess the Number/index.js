
const RandomNumber = parseInt((Math.random() * 100 + 1))

const UserGuessNumber = document.querySelector('.guessField')
const Submit = document.querySelector('#subt')
const GuessSlot = document.querySelector('.guesss')
const GuessRemening = document.querySelector('.remeningGuess')
const result = document.querySelector('.FinalResult')
UserGuessNumber.style.padding="5px"




let CurrentGuess = 1
let PlayGame = true;

if (PlayGame) {
    Submit.addEventListener('click', (e) => {
        e.preventDefault()
        let guessNumber = parseInt(UserGuessNumber.value)
        console.log("this is the number which user entered", guessNumber)
        ValidateingGuessNumber(guessNumber)

    })
}

function ValidateingGuessNumber(guessNumber){
    if(isNaN(guessNumber)){
        alert("Please Enter Valid Number")
    }
    else if(guessNumber<1){
        alert("Please Enter Valid  More then 1 Number")

    }
    else if(guessNumber>100){
        alert("please Enter Less then 100 Number")
    }
    else{
        if(CurrentGuess==11){
            displayMessages(`Game Over Right Number Was ${RandomNumber} `)
            displayGuessNumber()
            EndGame()
        }
        else{
            CheckGuessNumber(guessNumber)
        }
    }

}
function CheckGuessNumber(guessNumber){


}
function displayGuessNumber(guessNumber){

}
function displayMessages(messages){

}
function EndGame(){

}
function NewGame(){

}












