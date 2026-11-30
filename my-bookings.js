
document.addEventListener("DOMContentLoaded", function () {

    const bookingContainer = document.getElementById("bookingContainer");

    fetch("http://localhost:8081/api/bookings")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch bookings");
            }
            return response.json();
        })
        .then(bookings => {

            bookingContainer.innerHTML = "";

            if (bookings.length === 0) {
                bookingContainer.innerHTML =
                    '<p class="empty">No bookings found.</p>';
                return;
            }

            bookings.forEach(booking => {

                const card = document.createElement("div");
                card.className = "booking-card";

                card.innerHTML = `
                    <h3>${booking.movie}</h3>
                    <p><strong>Booking ID:</strong> ${booking.id}</p>
                    <p><strong>Theatre:</strong> ${booking.theatre}</p>
                    <p><strong>Date:</strong> ${booking.date}</p>
                    <p><strong>Time:</strong> ${booking.time}</p>
                    <p><strong>Seats:</strong> ${booking.seats}</p>
                    <p><strong>Amount:</strong> ₹${booking.amount}</p>
                `;

                bookingContainer.appendChild(card);
            });
        })
        .catch(error => {
            bookingContainer.innerHTML =
                '<p class="error">Unable to load bookings. Please start the backend server.</p>';

            console.error(error);
        });

});
