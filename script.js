
/* =========================
   MOBILE NAVBAR
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


/* =========================
   PORTFOLIO FILTER
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button

        this.classList.add("active");

        const filterValue = this.getAttribute("data-filter");

        portfolioItems.forEach(item => {

            const category = item.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });

    });

});


/* =========================
   REVIEWS SLIDER
========================= */

const reviews = [

    {
        name: "Sarah Ahmed",
        role: "Homeowner",
        text: "CasaCraft completely transformed our home. The attention to detail was incredible!",
        stars: "★★★★★"
    },

    {
        name: "Ali Hassan",
        role: "Business Owner",
        text: "Amazing work and a professional team. Our office looks beautiful and modern now.",
        stars: "★★★★★"
    },

    {
        name: "Fatima Khan",
        role: "Happy Client",
        text: "They understood our vision perfectly and created a space beyond our expectations.",
        stars: "★★★★★"
    }

];

let currentReview = 0;

const reviewName = document.getElementById("reviewName");
const reviewRole = document.getElementById("reviewRole");
const reviewText = document.getElementById("reviewText");
const reviewStars = document.getElementById("reviewStars");

const sliderDots = document.getElementById("sliderDots");

function showReview(index) {

    currentReview = (index + reviews.length) % reviews.length;

    const review = reviews[currentReview];

    reviewName.textContent = review.name;
    reviewRole.textContent = review.role;
    reviewText.textContent = review.text;
    reviewStars.textContent = review.stars;

    updateDots();

}


// Create slider dots

function createDots() {

    sliderDots.innerHTML = "";

    reviews.forEach((review, index) => {

        const dot = document.createElement("span");

        dot.classList.add("dot");

        dot.addEventListener("click", function () {
            showReview(index);
        });

        sliderDots.appendChild(dot);

    });

    updateDots();

}


// Update active dot

function updateDots() {

    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentReview
        );

    });

}


// Previous review

document.getElementById("prevBtn").addEventListener("click", function () {

    showReview(currentReview - 1);

});


// Next review

document.getElementById("nextBtn").addEventListener("click", function () {

    showReview(currentReview + 1);

});


// Automatic slider

let sliderInterval = setInterval(function () {

    showReview(currentReview + 1);

}, 5000);


// Initialize reviews

createDots();

showReview(0);


/* =========================
   CONTACT FORM VALIDATION
========================= */

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check empty fields

    if (!name || !email || !phone || !message) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please fill in all fields.";

        return;

    }

    // Validate email

    if (!emailPattern.test(email)) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter a valid email address.";

        return;

    }

    // Validate phone number

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter a valid phone number.";

        return;

    }

    // Show success message

    formMessage.style.color = "green";

    formMessage.textContent =
        "Thank you! Your message has been submitted successfully.";

    // Reset form

    contactForm.reset();

});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

// Select website sections and cards

const revealElements = document.querySelectorAll(
    ".about-image, .about-content, .service-card, " +
    ".portfolio-item, .review-card, .contact-info, " +
    ".contact-form, .section-heading"
);

// Add reveal class

revealElements.forEach(element => {

    element.classList.add("reveal");

});


// Observe elements when they enter viewport

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


// Observe all elements

revealElements.forEach(element => {

    revealObserver.observe(element);

});