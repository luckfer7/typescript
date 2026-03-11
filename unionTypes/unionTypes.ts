let score: number | string = 21;

score = 56;
score = "56"; 
score = "twenty one";

function displayScore(score: number | string) {
    console.log(`Your score is: ${score}`);
}

displayScore(85);
displayScore("eighty five");