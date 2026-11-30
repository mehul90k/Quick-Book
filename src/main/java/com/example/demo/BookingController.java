
package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingRepository bookingRepository;

    public BookingController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // SAVE BOOKING
    @PostMapping
    public Map<String, Object> createBooking(@RequestBody BookingRequest request) {

        Booking booking = new Booking(
            request.getMovie(),
            request.getTheatre(),
            request.getDate(),
            request.getTime(),
            request.getSeats(),
            request.getAmount()
        );

        Booking savedBooking = bookingRepository.save(booking);

        return Map.of(
            "message", "Booking saved successfully!",
            "bookingId", savedBooking.getId(),
            "movie", savedBooking.getMovie(),
            "theatre", savedBooking.getTheatre(),
            "date", savedBooking.getDate(),
            "time", savedBooking.getTime(),
            "seats", savedBooking.getSeats(),
            "amount", savedBooking.getAmount()
        );
    }

    // GET ALL BOOKINGS
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // REQUEST DATA
    public static class BookingRequest {

        private String movie;
        private String theatre;
        private String date;
        private String time;
        private String seats;
        private int amount;

        public BookingRequest() {}

        public String getMovie() { return movie; }
        public void setMovie(String movie) { this.movie = movie; }

        public String getTheatre() { return theatre; }
        public void setTheatre(String theatre) { this.theatre = theatre; }

        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }

        public String getTime() { return time; }
        public void setTime(String time) { this.time = time; }

        public String getSeats() { return seats; }
        public void setSeats(String seats) { this.seats = seats; }

        public int getAmount() { return amount; }
        public void setAmount(int amount) { this.amount = amount; }
    }
}
