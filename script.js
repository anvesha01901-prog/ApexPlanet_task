// Home page deal button alert
const offerBtn = document.getElementById("offerBtn");
if (offerBtn) {
    offerBtn.addEventListener("click", function () {
        alert("Special Offer: Use code YOURTRAVEL20 to get 20% off on your first trip booking!");
    });
}

// Packages page booking buttons alert
const bookButtons = document.querySelectorAll(".book-btn");
bookButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const tripName = btn.getAttribute("data-trip");
        alert("Thank you for choosing YourTravel! Your inquiry for '" + tripName + "' has been received.");
    });
});