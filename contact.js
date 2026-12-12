// Wait until the HTML Contact is ready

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