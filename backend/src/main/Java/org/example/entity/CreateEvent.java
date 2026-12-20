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
public class CreateEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long event_id;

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
    private Integer vip_price;

    @Column(nullable = false)
    private Integer vip_seats;

    @ManyToOne
    @JoinColumn(name="organizer_id",nullable = false)
    private User organizer_id;

    public LocalTime setTime() {
        return this.time = time;
    }
}