const nameInput = document.getElementById("visitorName");
const greetButton = document.getElementById("greetButton");
const greetingMessage = document.getElementById("greetingMessage");

greetButton.addEventListener("click", function () {

    const visitorName = nameInput.value.trim();
    if (visitorName === "") {

        greetingMessage.textContent = "Please enter your name!";

    } else {

        greetingMessage.textContent =
            "Hello, " + visitorName + "! Welcome to my website.";

    }

});