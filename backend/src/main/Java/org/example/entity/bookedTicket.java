package org.example.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Getter
@Setter
@NoArgsConstructor

@Entity
public class bookedTicket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="event_id",nullable = false)
    private CreateEvent event;

    @ManyToOne
    @JoinColumn(name = "attendee_id", nullable = false)
    private User attendee;

    private Integer generalQuantity;

    private Integer vipQuantity;

    private BigDecimal totalAmount;


    private String status;
}
