
// Select the Join the Club button
const joinButton = document.getElementById("joinButton");

// Select the message paragraph
const message = document.getElementById("message");

// Add a click event listener to the button
joinButton.addEventListener("click", function () {

    // Change the paragraph text when the button is clicked
    message.textContent =
        "Thank you for your interest in the Cyber Security Student Club!";

});
