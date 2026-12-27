function chooseCar(name) {
    document.getElementById("model").value = name;
    document.getElementById("result").textContent = "Demo only. No appointment will be made.";
}

function bookDrive(event) {
    event.preventDefault();
    let car = document.getElementById("model").value;
    let date = document.getElementById("date").value;
    let result = document.getElementById("result");

    if (new Date(date + "T23:59:59") < new Date()) {
        result.textContent = "Please choose today or a future date.";
    } else {
        result.textContent = "Demo booking for " + car + " on " + date + ". No appointment was made.";
    }
}

function sendMessage(event) {
    event.preventDefault();
    document.getElementById("reply").textContent = "Demo complete. Your message was not sent.";
    event.target.reset();
}
