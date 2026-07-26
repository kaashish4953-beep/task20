// Firebase import (sabse upar)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// Select Elements
let addButtons = document.querySelectorAll(".add-btn");
let removeButtons = document.querySelectorAll(".remove-btn");

let cartItems = document.getElementById("cartItems");
let total = document.getElementById("total");

let bookBtn = document.getElementById("bookNow");
let message = document.getElementById("message");

let heroButton = document.getElementById("bookServiceBtn");
let bookingSection = document.getElementById("services");

// Total Amount
let totalAmount = 0;

// Store Added Items
let items = [];
// Select Elements
let addButtons = document.querySelectorAll(".add-btn");
let removeButtons = document.querySelectorAll(".remove-btn");

let cartItems = document.getElementById("cartItems");
let total = document.getElementById("total");

let bookBtn = document.getElementById("bookNow");
let message = document.getElementById("message");

let heroButton = document.getElementById("bookServiceBtn");
let bookingSection = document.getElementById("services");

// Total Amount
let totalAmount = 0;

// Store Added Items
let items = [];

// Hero Button Scroll
heroButton.addEventListener("click", function () {
    bookingSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Add Items
addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let name = button.getAttribute("data-name");
        let price = Number(button.getAttribute("data-price"));

        items.push(name);

        totalAmount = totalAmount + price;

        updateCart();

    });

});

// Remove Items
removeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let name = button.getAttribute("data-name");
        let price = Number(button.getAttribute("data-price"));

        let index = items.indexOf(name);

        if (index != -1) {

            items.splice(index, 1);

            totalAmount = totalAmount - price;

            updateCart();

        }

    });

});

// Update Cart
function updateCart() {

    cartItems.innerHTML = "";

    if (items.length == 0) {

        cartItems.innerHTML = "<li>No items added.</li>";

    } else {

        items.forEach(function (item) {

            let li = document.createElement("li");

            li.innerText = item;

            cartItems.appendChild(li);

        });

    }

    total.innerText = totalAmount;

}

// Book Now
bookBtn.addEventListener("click", function () {

    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if (fullname == "" || email == "" || phone == "") {
        alert("Please fill all details.");
        return;
    }

    if (items.length == 0) {
        alert("Please add at least one service.");
        return;
    }

    let templateParams = {
        fullname: fullname,
        email: email,
        phone: phone,
        services: items.join(", "),
        total: totalAmount
    };

    emailjs.send(
        "service_6gtxaka",
        "template_95p52n3",
        templateParams
    )
    .then(function () {
        message.innerText =
        "Thank you For Booking the Service We will get back to you soon!";
    })
    .catch(function (error) {
        console.log(error);
        alert("Email could not be sent.");
    });

});
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// Book button
document.getElementById("bookBtn").addEventListener("click", async () => {

    let name = document.getElementById("name").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;

    try {

        await addDoc(collection(db, "bookings"), {
            customerName: name,
            service: service,
            bookingDate: date
        });

        alert("Booking Confirmed!");

    } catch(error) {
        console.log(error);
        alert("Booking Failed");
    }

});