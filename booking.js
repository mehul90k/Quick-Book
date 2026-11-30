
document.addEventListener("DOMContentLoaded", function () {

    const movie = new URLSearchParams(window.location.search).get("movie") || "Movie Name";

    const selectedMovieElement = document.getElementById("selectedMovie");
    const summaryMovie = document.getElementById("summaryMovie");
    const seatLayout = document.getElementById("seatLayout");
    const dateInput = document.getElementById("bookingDate");
    const confirmButton = document.getElementById("confirmBooking");

    if (!seatLayout || !dateInput || !confirmButton ||
        !selectedMovieElement || !summaryMovie) {
        alert("Booking page HTML elements are missing!");
        return;
    }

    selectedMovieElement.textContent = "Selected Movie: " + movie;
    summaryMovie.textContent = movie;

    const ticketPrice = 200;
    const occupiedSeats = ["A4", "A5", "B7", "C3", "C4", "D8", "E5", "F2"];

    // CREATE SEATS
    seatLayout.innerHTML = "";

    ["A", "B", "C", "D", "E", "F"].forEach(row => {

        const rowDiv = document.createElement("div");
        rowDiv.className = "seat-row";

        const label = document.createElement("span");
        label.className = "row-label";
        label.textContent = row;
        rowDiv.appendChild(label);

        for (let n = 1; n <= 10; n++) {

            const seatName = row + n;
            const seat = document.createElement("button");

            seat.type = "button";
            seat.className = "seat";
            seat.textContent = seatName;
            seat.dataset.seat = seatName;

            if (occupiedSeats.includes(seatName)) {
                seat.classList.add("occupied");
                seat.disabled = true;
            }

            seat.addEventListener("click", function () {
                if (seat.classList.contains("selected")) {
                    seat.classList.remove("selected");
                } else {
                    if (seatLayout.querySelectorAll(".selected").length >= 10) {
                        alert("Maximum 10 seats can be selected.");
                        return;
                    }
                    seat.classList.add("selected");
                }

                updateSummary();
            });

            rowDiv.appendChild(seat);
        }

        seatLayout.appendChild(rowDiv);
    });

    // THEATRE
    document.querySelectorAll(".theatre-option").forEach(button => {
        button.addEventListener("click", function () {

            document.querySelectorAll(".theatre-option").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            updateSummary();
        });
    });

    // DATE
    const today = new Date();

    dateInput.min = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.addEventListener("change", updateSummary);

    // TIME
    document.querySelectorAll(".show-option").forEach(button => {
        button.addEventListener("click", function () {

            document.querySelectorAll(".show-option").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            updateSummary();
        });
    });

    // READ SELECTED VALUES DIRECTLY FROM HTML
    function getTheatre() {
        const active = document.querySelector(".theatre-option.active");
        return active ? active.dataset.theatre : "";
    }

    function getTime() {
        const active = document.querySelector(".show-option.active");
        return active ? active.dataset.time : "";
    }

    function getSeats() {
        return Array.from(seatLayout.querySelectorAll(".seat.selected"))
            .map(seat => seat.dataset.seat);
    }

    // SUMMARY
    function updateSummary() {

        const theatre = getTheatre();
        const date = dateInput.value;
        const time = getTime();
        const seats = getSeats();

        document.getElementById("summaryTheatre").textContent = theatre || "-";
        document.getElementById("summaryDate").textContent = date || "-";
        document.getElementById("summaryTime").textContent = time || "-";
        document.getElementById("summarySeats").textContent = seats.join(", ") || "-";
        document.getElementById("summaryTickets").textContent = seats.length;
        document.getElementById("totalPrice").textContent = seats.length * ticketPrice;
    }

    // CONFIRM
    confirmButton.addEventListener("click", async function () {

        const theatre = getTheatre();
        const date = dateInput.value;
        const time = getTime();
        const seats = getSeats();

        if (!theatre || !date || !time || seats.length === 0) {
            alert("Please select theatre, date, show time and seats.");
            return;
        }

        const bookingData = {
            movie: movie,
            theatre: theatre,
            date: date,
            time: time,
            seats: seats.join(", "),
            amount: seats.length * ticketPrice
        };

        confirmButton.disabled = true;
        confirmButton.textContent = "Processing...";

        try {

            const response = await fetch("http://localhost:8081/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                throw new Error("Backend booking failed: " + response.status);
            }

            await response.json();

            localStorage.setItem(
                "quickBookBooking",
                JSON.stringify(bookingData)
            );

            const paymentDetails = new URLSearchParams(bookingData);

            window.location.href = "payment.html?" + paymentDetails.toString();

        } catch (error) {

            console.error(error);
            alert("Backend connection failed. Check that Spring Boot is running on port 8081.");

            confirmButton.disabled = false;
            confirmButton.textContent = "Confirm Booking";
        }
    });

    updateSummary();

});

