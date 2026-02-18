document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    const name = document.getElementById("name").value.trim();
    const rating = document.getElementById("rating").value;
    const feedback = document.getElementById("feedback").value.trim();
    const message = document.getElementById("message");

    if (name === "" || rating === "" || feedback === "") {
        message.style.color = "red";
        message.innerText = "Please fill all fields!";
        return;
    }

    message.style.color = "lightgreen";
    message.innerText = "Thank you for your feedback!";

    // Clear form after submit
    document.getElementById("feedbackForm").reset();
});
