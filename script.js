// BANKASSIST - Main JavaScript

// Scroll to complaint section
function startComplaint() {
    const complaintSection = document.getElementById("complaint");

    if (complaintSection) {
        complaintSection.scrollIntoView({
            behavior: "smooth"
        });
    } else {
        alert("Complaint submission will be available soon!");
    }
}

// Track a complaint
function trackComplaint() {
    const trackingSection = document.getElementById("track");

    if (trackingSection) {
        trackingSection.scrollIntoView({
            behavior: "smooth"
        });
    } else {
        alert("Complaint tracking will be available soon!");
    }
}

// Welcome message
document.addEventListener("DOMContentLoaded", function () {
    console.log("BANKASSIST is running successfully.");
});
