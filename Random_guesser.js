const prompt = require("prompt-sync")();

correctAnswer = 3

const target = 1 + Math.round(Math.random()* 10);
console.log(target)

let guesses = 0;

const guess = Number (prompt("Guess the number (0-100):"));
console.log(guess);

if( guess === target){
    console.log("correct");
    correctAnswer += 1
}else{
    console.log("minus point")
    correctAnswer -= 1
}


const guess2 = Number (prompt("Guess the number (0-100):"));
console.log(guess2);

if( guess2 === target){
    console.log("correct");
    correctAnswer += 1
}else{
    console.log("minus point")
    correctAnswer -= 1
}


const guess3 = Number (prompt("Guess the number (0-100):"));
console.log(guess3);

if( guess3 ===  target){
    console.log("correct");
    correctAnswer += 1
}else{
    console.log("minus point")
    correctAnswer -= 1
}

console.log(correctAnswer)
console.log("Thank you for playing the game")

const restart = prompt("Do you still want to continue? press {R} to start again or {Q} to exit:");

if (restart.toUpperCase() === ("R")){

    points = 10
    const target2 = 1 + Math.round(Math.random()* 100);


console.log("The rules still the same, however the difficulty is not the same.")

const guess2 = prompt("What do you think the number is?");

if (guess2 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}


const guess3= prompt("What do you think the number is?");

if (guess3 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}



const guess4= prompt("What do you think the number is?");

if (guess4 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}


const guess5= prompt("What do you think the number is?");

if (guess5 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}


const guess6 = prompt("What do you think the number is?");

if (guess6 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}

if (points < 2){
    console.log("Here's the hint")
    console.log(target2 + 1 + Math.round(Math.random()* 10))
    console.log("The number provided are near to the target number.")
    console.log("5 chances to go.")
    
}



const guess7 = prompt("What do you think the number is?");

if (guess7 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}


const guess8= prompt("What do you think the number is?");

if (guess8 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}


const guess9= prompt("What do you think the number is?");

if (guess9 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}



const guess10= prompt("What do you think the number is?");

if (guess10 === target2){
     console.log("correct")
     points += 3
}  else {
    console.log("False")
    points -= 2
}

if (points > -26){
    console.log(target2)
    console.log("here's the main number.")
    console.log("You lost the game therefore your points will be categorize to 0")
    points = 0
    console.log(points)
    result = points + correctAnswer
    console.log(result)
    console.log("here's the total score for this game")



}

}if(restart.toUpperCase() === ("Q")){
    console.log("Have a great day.")

}
