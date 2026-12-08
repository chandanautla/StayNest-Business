// 1. MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// 2. AUTOMATIC FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// 3. WHATSAPP CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const email = document.getElementById("guestEmail").value;
    const phone = document.getElementById("guestPhone").value;
    const message = document.getElementById("guestMessage").value;

    // Replace this with the hotel's WhatsApp number
    const hotelWhatsApp = "91XXXXXXXXXX";

    const whatsappMessage =
        `Hello StayNest Hotel!\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Enquiry: ${message}`;

    const whatsappURL =
        `https://wa.me/${hotelWhatsApp}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

    contactForm.reset();
});


// 4. WELCOME MESSAGE
console.log("Welcome to StayNest Business Website!");
console.log("JavaScript loaded successfully.");

// 5. BOOKING FORM

const bookingForm = document.getElementById("bookingForm");

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

// Prevent selecting past dates
const today = new Date().toISOString().split("T")[0];

checkin.min = today;
checkout.min = today;

// Update checkout minimum date
checkin.addEventListener("change", function () {
    checkout.min = checkin.value;

    if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = "";
    }
});

// Booking form submission
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const guests = document.getElementById("guests").value;

    if (checkout.value <= checkin.value) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    // Replace with actual hotel WhatsApp number
    const bookingWhatsApp = "91XXXXXXXXXX";

    const message =
        `Hello StayNest Hotel! I want to enquire about room availability.\n\n` +
        `Check-in: ${checkin.value}\n` +
        `Check-out: ${checkout.value}\n` +
        `Guests: ${guests}\n\n` +
        `Please share availability and pricing.`;

    const url =
        `https://wa.me/${bookingWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});