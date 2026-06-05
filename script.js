// Welcome Message

window.onload = function () {
    console.log("Portfolio Website Loaded Successfully");
};

// Smooth Highlight

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigated to " + link.textContent);
    });
});