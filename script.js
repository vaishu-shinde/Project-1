// ===============================
// Config — update this if the owner's booking email changes
// ===============================
const BOOKING_EMAIL = "sbhagvat888@gmail.com";

// ===============================
// Current Year in Footer
// ===============================
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// ===============================
// "Book this vehicle" buttons -> pre-select in the form
// ===============================
document.querySelectorAll("[data-vehicle]").forEach(btn => {
  btn.addEventListener("click", function () {
    const vehicleSelect = document.getElementById("vehicle");
    if (vehicleSelect) vehicleSelect.value = this.dataset.vehicle;
  });
});

// ===============================
// Booking Form Validation + Submission
// ===============================
const bookingForm = document.getElementById("bookingForm");
const submitBtn = document.getElementById("submitBtn");

bookingForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const vehicle = document.getElementById("vehicle").value;
  const pickup = document.getElementById("pickup").value;
  const returnDate = document.getElementById("return").value;
  const message = document.getElementById("message").value.trim();

  if (name.length < 3) {
    alert("Please enter a valid name.");
    return;
  }

  const mobilePattern = /^[6-9]\d{9}$/;
  if (!mobilePattern.test(mobile)) {
    alert("Enter a valid 10-digit mobile number.");
    return;
  }

  if (vehicle === "") {
    alert("Please select a vehicle.");
    return;
  }

  if (pickup === "" || returnDate === "") {
    alert("Please select pickup and return dates.");
    return;
  }

  if (pickup > returnDate) {
    alert("Return date must be after pickup date.");
    return;
  }

  const originalLabel = submitBtn.textContent;
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${BOOKING_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        _subject: "New booking — Rokdeshwar Rental",
        name,
        mobile,
        vehicle,
        pickup,
        return: returnDate,
        message
      })
    });

    if (!response.ok) throw new Error("Request failed");

    alert(
      "🎉 Booking request sent!\n\n" +
      "Name: " + name +
      "\nVehicle: " + vehicle +
      "\nPickup: " + pickup +
      "\nReturn: " + returnDate +
      "\n\nWe'll call you back shortly to confirm."
    );

    bookingForm.reset();

  } catch (err) {
    // Fall back to a direct email so the booking is never lost
    alert(
      "We couldn't send that automatically. Please call +91 97653 31445, " +
      "or your email app will now open with the booking details pre-filled."
    );
    const body = encodeURIComponent(
      `Name: ${name}\nMobile: ${mobile}\nVehicle: ${vehicle}\nPickup: ${pickup}\nReturn: ${returnDate}\nDetails: ${message}`
    );
    window.location.href = `mailto:${BOOKING_EMAIL}?subject=New booking - Rokdeshwar Rental&body=${body}`;
  } finally {
    submitBtn.textContent = originalLabel;
    submitBtn.disabled = false;
  }
});

// ===============================
// Scroll To Top Button
// ===============================
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  const scrolled = document.body.scrollTop > 200 || document.documentElement.scrollTop > 200;
  topBtn.style.display = scrolled ? "block" : "none";
});

function topFunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===============================
// Smooth Scrolling + auto-close mobile menu
// ===============================
const navCollapseEl = document.getElementById("menu");
const bsCollapse = window.bootstrap ? new bootstrap.Collapse(navCollapseEl, { toggle: false }) : null;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });

    // Close the mobile nav after tapping a link
    if (bsCollapse && navCollapseEl.classList.contains("show")) {
      bsCollapse.hide();
    }
  });
});

// ===============================
// Highlight Active Navigation Link
// ===============================
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
  link.addEventListener("click", function () {
    navLinks.forEach(item => item.classList.remove("active"));
    this.classList.add("active");
  });
});