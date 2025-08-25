var baliScore = 0;
var newYorkScore = 0;

var questionCount = 0;

var result = document.getElementById("result");
var restart = document.getElementById("restart");

// Question 1
var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");

// Question 2
var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");

// Question 3
var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");

// Event Listeners
q1a1.addEventListener("click", function() { handleAnswer("newYork", [q1a1, q1a2], q1a1); });
q1a2.addEventListener("click", function() { handleAnswer("bali", [q1a1, q1a2], q1a2); });

q2a1.addEventListener("click", function() { handleAnswer("bali", [q2a1, q2a2], q2a1); });
q2a2.addEventListener("click", function() { handleAnswer("newYork", [q2a1, q2a2], q2a2); });

q3a1.addEventListener("click", function() { handleAnswer("bali", [q3a1, q3a2], q3a1); });
q3a2.addEventListener("click", function() { handleAnswer("newYork", [q3a1, q3a2], q3a2); });

restart.addEventListener("click", restartQuiz);

function handleAnswer(destination, buttons, clickedButton) {
  // Score tracking
  if (destination === "bali") {
    baliScore++;
  } 
  else {
    newYorkScore++;
  }
  questionCount++;

  // Disable both buttons for this question
  buttons.forEach(btn => {
    btn.disabled = true;
    btn.style.opacity = btn === clickedButton ? "1" : "0.5"; // Fade out the one not clicked
    btn.style.cursor = "default";
  });

  console.log(`questionCount = ${questionCount}, baliScore = ${baliScore}, newYorkScore = ${newYorkScore}`);

  // Checks if quiz is done
  if (questionCount === 3) {
    updateResult();
  }
}

function updateResult() {
  if (baliScore >= 2) {
    result.innerHTML = "You should visit Bali!";
    console.log("You should visit Bali!");
  } else {
    result.innerHTML = "You should visit New York!";
    console.log("You should visit New York!");
  }
}

function restartQuiz() {
  // Reset score and count
  result.innerHTML = "Your result is...";
  questionCount = 0;
  baliScore = 0;
  newYorkScore = 0;

  // Re-enable and reset styles for all option buttons
  const allButtons = [q1a1, q1a2, q2a1, q2a2, q3a1, q3a2];
  allButtons.forEach(btn => {
    btn.disabled = false;
    btn.style.opacity = "1";
    btn.style.cursor = "pointer";
  });
}
