// Run after page loads
window.onload = function () {

    // 🔍 SELECT ELEMENTS
    const button = document.getElementById("searchBtn");
    const input = document.getElementById("searchInput");

    // 🔍 SEARCH FUNCTION
    function performSearch() {
        let query = input.value.trim();

        if (query === "") {
            alert("Please enter a destination!");
            return;
        }

        // Change button text (animation)
        button.innerText = "Searching...";
        button.style.backgroundColor = "#00c3ff";

        // Redirect after short delay
        setTimeout(() => {
           window.open(
    "https://www.google.com/search?q=" + encodeURIComponent(query),
    "_blank"
);
        }, 800);
    }

    // 🖱️ CLICK EVENT
    button.addEventListener("click", performSearch);

    // ⌨️ ENTER KEY SUPPORT
    input.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            performSearch();
        }
    });

    // ✨ TYPING PLACEHOLDER EFFECT
    const text = "Search your dream destination...";
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            input.setAttribute("placeholder", text.substring(0, index + 1));
            index++;
            setTimeout(typeEffect, 60);
        }
    }

    typeEffect();

};