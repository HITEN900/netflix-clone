// Select the button
const getStartedBtn = document.getElementById("getStarted");

// Add click event
getStartedBtn.addEventListener("click", () => {
    // Example 1: Scroll to a section
    const section = document.querySelector(".signup-section"); // your target section
    section.scrollIntoView({ behavior: "smooth" });

    // Example 2: Redirect to another page
    // window.location.href = "signup.html";

    // Example 3: Show alert
    // alert("Welcome to Netflix-style experience!");
});
