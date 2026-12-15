
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message is received.";

    localStorage.setItem("visitorName", name);

    form.reset();
});
const toggleBtn = document.getElementById("toggleBtn");
const details = document.getElementById("myDetails");

toggleBtn.addEventListener("click", function() {

    if (details.style.display === "none") {
        details.style.display = "block";
    } else {
        details.style.display = "none";
    }

});