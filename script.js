function checkReading(){
    document.getElementById("readingResult").innerHTML =
    "Correct! Technology makes learning engaging.";
}

const essay = document.getElementById("essay");

if(essay){
    essay.addEventListener("input", () => {

        let words = essay.value.trim().split(/\s+/).length;

        document.getElementById("count").innerHTML = words;
    });
}

function saveEssay(){

    localStorage.setItem(
        "essay",
        document.getElementById("essay").value
    );

    document.getElementById("savedMessage").innerHTML =
    "Writing saved successfully!";
}

function listeningAnswer(){

    document.getElementById("listenResult").innerHTML =
    "Correct! The topic is educational technology.";
}

function correct(){

    document.getElementById("quizResult").innerHTML =
    "Correct Answer!";
}

function wrong(){

    document.getElementById("quizResult").innerHTML =
    "Wrong Answer!";
}

function postComment(){

    let comment = document.getElementById("comment").value;

    let div = document.createElement("div");

    div.innerHTML = comment;

    document.getElementById("comments").appendChild(div);
}

function startSpeech(){

    const recognition =
    new webkitSpeechRecognition();

    recognition.onresult = function(event){

        document.getElementById("speechOutput").innerHTML =
        event.results[0][0].transcript;
    }

    recognition.start();
}