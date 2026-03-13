document
  .querySelector("#quizForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let score = 0;
    let wrongAnswers = [];

    const answers = [
      "#correct1",
      "#correctPresident",
      "#go",
      "#correctSpell12",
      "#correctk2",
      "#danishOnly",
      "#twoApples",
      "#caveHiraCorrect",
      "#into",
      "#correctAns",
      "#correctRiddle",
      "#orangeC",
      "#correctMonth",
      "#riddle11OptionC"
    ];

    answers.forEach((selector) => {
       const correctOption = document.querySelector(selector); 
      if (document.querySelector(selector).checked) {
        score++;
      }
      else {
        const selectedWrong = document.querySelector(`input[name="${correctOption.name}"]:checked`);
        if (selectedWrong) {
          const wrongLabel = document.querySelector(`label[for="${selectedWrong.id}"]`).innerText;
           wrongAnswers.push(wrongLabel);
        }
      }
  });

    const riddleAnswer = document.getElementById("riddleAnswer").value.trim().toLowerCase();
if (riddleAnswer === "dark" || riddleAnswer === "darkness") { 
  score++; 
} else {
  wrongAnswers.push(`You wrote: "${riddleAnswer}" ("Do quiz again😏")`); 
  score--; 
}

//storing score 
  sessionStorage.setItem("score", score);
  sessionStorage.setItem("wrongAnswers", JSON.stringify(wrongAnswers));
  window.open('resultPage.html', '_blank');

  // window.location.reload();
  });

  //submit button jumping 
let count = 0; 
const btn = document.getElementById("submitBtn"); 
const form = document.getElementById("quizForm");  

btn.addEventListener("click", (e) => {
    e.preventDefault();  
    count++;
if (form.checkValidity()) {
    if (count < 7) {
        btn.style.transform = `translate(${Math.random() * 600}px, ${Math.random() * 240}px)`; 
    } else {
      setTimeout(() => {
        form.requestSubmit(); 
         }, 1300);
    }
}
else{
      form.reportValidity();
    }
});