// Wait until the HTML Contact is ready

$("#name").on("input", function() {
    const name = $(this).val().trim();

    if (name.length < 2) {
        $("#nameError").text("Name must contain at least 2 characters.");
    } else if (!/^[A-Za-z ]+$/.test(name)) {
        $("#nameError").text("Name must contain letters only.");
    } else {
        $("#nameError").text("");
    }
});

$(document).ready(function() {

    // Listen for form submission
    $("#contactForm").on("submit", function (event) {
        
        // Prevent page reload
        event.preventDefault();

        // Display confirmation
        $("#formMessage").text(
            "Your feedback has been submitted in this demo. No message was sent."
        );

        // Clear the form
        this.reset();
    });
});

