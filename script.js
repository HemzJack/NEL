
function showSlides(slideshowContainer) {
  const slides = slideshowContainer.getElementsByClassName(
    "destination-img slide"
  );
  let slideIndex = 0;

  slides[slideIndex].style.display = "block";

  function changeSlide(n) {
    slides[slideIndex].style.display = "none";
    slideIndex += n;

    if (slideIndex >= slides.length) {
      slideIndex = 0;
    } else if (slideIndex < 0) {
      slideIndex = slides.length - 1;
    }

    slides[slideIndex].style.display = "block";
  }

  const prevButton = slideshowContainer.querySelector(".prev");
  const nextButton = slideshowContainer.querySelector(".next");

  prevButton.onclick = function () {
    changeSlide(-1);
  };
  nextButton.onclick = function () {
    changeSlide(1);
  };
}

window.onload = function () {
  const slideshowContainers = document.querySelectorAll(".slideshow-container");
  slideshowContainers.forEach((container) => {
    showSlides(container);
  });
};

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    localStorage.setItem("activeLink", this.getAttribute("data-name"));
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const activeLink = localStorage.getItem("activeLink");
  if (activeLink) {
    navLinks.forEach((link) => {
      if (link.getAttribute("data-name") === activeLink) {
        link.classList.add("active");
      }
    });
  }
});

const bookingForm = document.getElementById("booking-form");
const closeButton = document.getElementById("close-button");
const destinationImage = document.getElementById("destination-image");

function showBookingForm() {
  bookingForm.style.display = "block";
}

function closeBookingForm() {
  bookingForm.style.display = "none";
}

document
  .getElementById("submit-booking")
  .addEventListener("click", showBookingForm);

closeButton.addEventListener("click", closeBookingForm);

document
  .getElementById("cancel-booking")
  .addEventListener("click", closeBookingForm);

const ticketPrices = {
  Bali: 400000,
  Yogyakarta: 300000,
  "Raja Ampat": 1000000,
  "Danau Toba": 600000,
  "Pulau Komodo": 750000,
  "Gunung Bromo": 350000,
  "Labuan Bajo": 800000,
  "Pulau Seribu": 200000,
};

const destinationImages = {
  Bali: "https://c4.wallpaperflare.com/wallpaper/179/915/685/photography-water-reflection-bali-wallpaper-preview.jpg",
  Yogyakarta:
    "https://w0.peakpx.com/wallpaper/145/782/HD-wallpaper-candi-sewu-buddhist-temple-indonesian-landmarks-yogyakarta-buddhism-central-java-indonesia.jpg",
  "Raja Ampat":
    "https://media.istockphoto.com/id/1281766404/id/foto/keindahan-wayag.jpg?s=612x612&w=0&k=20&c=eurlDfTCOxPHrrJIeZuFhaXX7tlJMy7IPzQW1FQ3QLc=",
  "Danau Toba":
    "https://kliksumut.com/wp-content/uploads/2016/09/danau-toba.jpg",
  "Pulau Komodo":
    "https://lh3.googleusercontent.com/proxy/PmFSVWV9TS-WUxcCu6vqqj0ockrQt-j7rZuCPe-1xkSCxBxUUvjGYDdDFfbISvURvj8zzDYwiFtdt1GJRxs85Uy2bEfXkhLK1zKYaOBXhKHOuQEJq29A60G55WNPhS9-0tAbi6LMm-zOs2BIFPnEh6wgMg9WBpvTRBTp-zVvnMTiJGe0Zi8rF-Y9VPG-vDxgQTODS5xmJyi2okKkPnRMlqLunh4KqDesBtkC",
  "Gunung Bromo":
    "https://i.pinimg.com/originals/78/91/60/7891603cf5fd03a69a3afa598ca83c5e.jpg",
  "Labuan Bajo":
    "https://images.pexels.com/photos/15879944/pexels-photo-15879944.jpeg?cs=srgb&dl=pexels-javaistan-15879944.jpg&fm=jpg",
  "Pulau Seribu":
    "https://aspeksindo.or.id/wp-content/uploads/2021/05/008073500_1545647688-Ayer_1-1600x900.jpg",
};

document.addEventListener("DOMContentLoaded", function () {
  const destinationCards = document.querySelectorAll(".destination-card");
  const bookingForm = document.getElementById("booking-form");
  const submitButton = document.getElementById("submit-booking");
  const cancelButton = document.getElementById("cancel-booking");
  const priceDisplay = document.getElementById("ticket-price");
  const quantityInput = document.getElementById("quantity");
  let selectedDestination = "";

  destinationCards.forEach((card) => {
    card.addEventListener("click", function () {
      selectedDestination = card.querySelector(".destination-name").innerText;
      bookingForm.style.display = "block";
      priceDisplay.innerText = `Harga Tiket: Rp ${ticketPrices[
        selectedDestination
      ].toLocaleString()}`;
      quantityInput.value = 1; 

 
      destinationImage.src = destinationImages[selectedDestination];
      destinationImage.style.display = "block";
    });
  });

  closeButton.addEventListener("click", function () {
    bookingForm.style.display = "none";
    destinationImage.style.display = "none";
  });

  cancelButton.addEventListener("click", function () {
    bookingForm.style.display = "none";
    destinationImage.style.display = "none";
  });

  submitButton.addEventListener("click", function () {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value; 
    const email = document.getElementById("email").value;
    const quantity = parseInt(quantityInput.value);

    if (name && phone && email && quantity > 0) {
      const totalPrice = ticketPrices[selectedDestination] * quantity;
      alert(
        `Tiket untuk ${selectedDestination} telah dipesan atas nama ${name} sebanyak ${quantity} tiket. Total Harga: Rp ${totalPrice.toLocaleString()}.`
      );

      const bookingInfo = {
        name: name,
        phone: phone,
        email: email,
        destination: selectedDestination,
        quantity: quantity,
        totalPrice: totalPrice,
        departureDate: document.getElementById("departure-date").value,
      };
      localStorage.setItem("bookingInfo", JSON.stringify(bookingInfo));

      bookingForm.style.display = "none";
      document.getElementById("name").value = "";
      document.getElementById("phone").value = "";
      document.getElementById("email").value = "";
      quantityInput.value = "";

      window.location.href = "pesanan.html";
    } else {
      alert("Silakan lengkapi semua field dengan benar.");
    }
  });

  cancelButton.addEventListener("click", function () {
    bookingForm.style.display = "none";
    document.getElementById("name").value = "";
    quantityInput.value = "";
  });

  quantityInput.addEventListener("input", function () {
    const quantity = parseInt(quantityInput.value);
    if (quantity > 0) {
      const totalPrice = ticketPrices[selectedDestination] * quantity;
      priceDisplay.innerText = `Harga Tiket: Rp ${totalPrice.toLocaleString()}`;
    } else {
      priceDisplay.innerText = `Harga Tiket: Rp ${ticketPrices[
        selectedDestination
      ].toLocaleString()}`;
    }
  });
});

document.querySelectorAll(".book-ticket").forEach((button) => {
  button.addEventListener("click", function () {
    const card = this.parentElement;
    const destination = card.querySelector(".destination-name").innerText;
    const priceText = card.querySelector(".destination-price").innerText;
    const price = priceText.includes("Gratis")
      ? 0
      : parseInt(priceText.replace(/[^0-9]/g, ""));

    document.getElementById("destination").value = destination;

    const schedules = {
      Bali: ["01 Januari 2026", "08:00 WIB"],
      Yogyakarta: ["02 Januari 2026", "09:00 WIB"],
      "Raja Ampat": ["03 Januari 2026", "10:00 WIB"],
      "Danau Toba": ["04 Januari 2026", "11:00 WIB"],
      "Pulau Komodo": ["05 Januari 2026", "12:00 WIB"],
      "Gunung Bromo": ["06 Januari 2026", "05:00 WIB"],
      "Labuan Bajo": ["07 Januari 2026", "07:00 WIB"],
      "Pulau Seribu": ["08 Januari 2026", "06:30 WIB"],
    };

    if (schedules[destination]) {
      const [date, time] = schedules[destination];
      document.getElementById("departure-date").value = `${date} ${time}`;
    }

    document.getElementById("booking-form").style.display = "block";
  });
});
