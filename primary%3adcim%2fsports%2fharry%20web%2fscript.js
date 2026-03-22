function askAI(){
    let q = document.getElementById("question").value;
    let res = document.getElementById("aiResponse");

    if(q === ""){
        res.innerHTML = "Enter a question";
        return;
    }

    res.innerHTML = "Thinking...";

    setTimeout(()=>{
        res.innerHTML = "AI Explanation: " + q + " explained simply for better understanding.";
    },1000);
}

function summarizeNotes(){
    let notes = document.getElementById("notes").value;
    let out = document.getElementById("summary");

    if(notes === ""){
        out.innerHTML = "Paste notes first";
        return;
    }

    out.innerHTML = notes.substring(0,120) + "...";
}

function generateQuiz(){
    let topic = document.getElementById("quizTopic").value;
    let out = document.getElementById("quiz");

    if(topic === ""){
        out.innerHTML = "Enter topic";
        return;
    }

    out.innerHTML =
    "1. Define " + topic + "<br>" +
    "2. Explain " + topic + "<br>" +
    "3. Importance of " + topic;
}