package com.example.demo;

import jakarta.persistence.*;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String movie;
    private String theatre;
    private String date;
    private String time;
    private String seats;
    private int amount;

    public Booking() {}

    public Booking(String movie, String theatre, String date,
                   String time, String seats, int amount) {
        this.movie = movie;
        this.theatre = theatre;
        this.date = date;
        this.time = time;
        this.seats = seats;
        this.amount = amount;
    }

    public Long getId() { return id; }
    public String getMovie() { return movie; }
    public String getTheatre() { return theatre; }
    public String getDate() { return date; }
    public String getTime() { return time; }
    public String getSeats() { return seats; }
    public int getAmount() { return amount; }
}