
document.addEventListener("DOMContentLoaded", function () {

    const booking = JSON.parse(
        localStorage.getItem("quickBookBooking") || "{}"
    );

    document.getElementById("movie").textContent = booking.movie || "-";
    document.getElementById("theatre").textContent = booking.theatre || "-";
    document.getElementById("date").textContent = booking.date || "-";
    document.getElementById("time").textContent = booking.time || "-";
    document.getElementById("seats").textContent = booking.seats || "-";
    document.getElementById("amount").textContent = booking.amount || "-";

});
