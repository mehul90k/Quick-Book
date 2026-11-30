
document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);

    document.getElementById("movie").textContent = params.get("movie") || "-";
    document.getElementById("theatre").textContent = params.get("theatre") || "-";
    document.getElementById("date").textContent = params.get("date") || "-";
    document.getElementById("time").textContent = params.get("time") || "-";
    document.getElementById("seats").textContent = params.get("seats") || "-";
    document.getElementById("amount").textContent = params.get("amount") || "0";

    const payButton = document.getElementById("payNow");

    payButton.onclick = function () {

        const payment = document.querySelector('input[name="payment"]:checked');

        if (!payment) {
            alert("Please select a payment method.");
            return;
        }

        if (!params.get("amount") || params.get("amount") === "0") {
            alert("Booking details missing!");
            return;
        }

        localStorage.setItem("quickBookBooking", JSON.stringify({
            movie: params.get("movie"),
            theatre: params.get("theatre"),
            date: params.get("date"),
            time: params.get("time"),
            seats: params.get("seats"),
            amount: params.get("amount"),
            method: payment.value
        }));

        window.location.assign("http://127.0.0.1:5500/success.html");
    };
});
