package org.example.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class BookedTicket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long booked_id;

    @ManyToOne
    @JoinColumn(name="event_id",nullable = false)
    private CreateEvent event_id;

    @ManyToOne
    @JoinColumn(name="Attendee_id",nullable = false)
    private User user_id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false,columnDefinition = "TEXT")
    private String imageUrl;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalTime time;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private Integer general_price;

    @Column(nullable = false)
    private Integer general_seats;

    @Column(nullable = false)
    private Integer general_quantity;


    @Column(nullable = false)
    private Integer vip_price;

    @Column(nullable = false)
    private Integer total_amount;

    @Column(nullable = false)
    private Integer vip_seats;
    @Column(nullable = false)
    private Integer vip_quantity;

}
