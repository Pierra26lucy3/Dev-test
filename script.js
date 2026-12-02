const nameInput = document.getElementById("visitorName");
const greetButton = document.getElementById("greetButton");
const greetingMessage = document.getElementById("greetingMessage");
const contactForm = document.getElementById("contactForm");

// Select contact form fields
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");
const formMessgae = document.getElementById("formMessage");
const phone =document.getElementById("phone");

greetButton.addEventListener("click", function () {

    const visitorName = nameInput.value.trim();
    if (visitorName === "") {

        greetingMessage.textContent = "Please enter your name!";

    } else {

        greetingMessage.textContent =
            "Hello, " + visitorName + "! Welcome to my website.";
    }

});

//Contact form validation
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nameValue = fullName.value.trim();
    const emailValue = email.value.trim();
    const subjectValue = subject.value.trim();
    const messageValue = message.value.trim();
    const phoneValue = phone.value.trim();

    if  (nameValue === "" || 
        emailValue === "" ||
        subjectValue === "" ||
        phoneValue === "" ||
        messageValue === "") {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
        return;
    } 
    //Check name length
    if (nameValue.length < 3) {
        formMessage.textContent = "Name must contain at least 3 characters.";
        formMessage.style.color = "red";
        return;
    }
    if(phoneValue.length < 10) {
        formMessage.textContent = "Please enter a valid phone number.";
        formMessage.style.color = "red";
        return;
    }
    //Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
        return;
    }
    //Check message length
    if(messageValue.length < 10) {
        formMessage.textContent = "Message must contain at least 10 characters.";
        formMessage.style.color = "red";
        return;
    }
    //Display success message
    formMessage.textContent = "Thankyou," + nameValue +"! Your form is valid.";
    formMessage.style.color = "green";

    contactForm.reset();
});