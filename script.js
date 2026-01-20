var questions = document.getElementsByClassName("question");
var nextBtn = document.getElementById("nextBtn");
var submitBtn = document.getElementById("submitBtn");
var resultDiv = document.getElementById("result");
var timerDiv = document.getElementById("timer");

var index = 0;
var score = 0;
var time = 300; 



var countdown = setInterval(function () {
    var min = Math.floor(time / 60);
    var sec = time % 60;

    if (sec < 10) {
        sec = "0" + sec;
    }

    timerDiv.innerHTML = "Temps restant : " + min + ":" + sec;
    time--;

    if (time < 0) {
        clearInterval(countdown);
        terminerQuiz();
    }
}, 1000);

nextBtn.onclick = function () {
    if (!verifierReponse()) {
        alert("Veuillez choisir une réponse");
        return;
    }

    questions[index].style.display = "none";
    index++;

    if (index == questions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline";
    }

    questions[index].style.display = "block";
};

submitBtn.onclick = function () {

   terminerQuiz();
};

function verifierReponse() {
    var radios = questions[index].getElementsByTagName("input");
    var bonneReponse = questions[index].getAttribute("data-answer");

    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            if (radios[i].value == bonneReponse) {
                score++;
            }
            return true;
        }
    }
    return false;
}
function terminerQuiz() {
    document.getElementById("quizForm").style.display = "none";
    timerDiv.style.display = "none";

    document.getElementById("result").style.display = "block";
    document.getElementById("scoreFinal").value =
        score + " / " + questions.length;
            document.getElementById("correction").style.display = "block";

}
