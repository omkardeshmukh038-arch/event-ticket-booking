package org.example.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor

@Entity
public class TicketConfiguration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "event_id", unique = true, nullable = false)
    private CreateEvent event_id;

    @Column(nullable = false)
    private Integer general_price;
    @Column(nullable = false)
    private Integer general_ticket_seats;

    @Column(nullable = false)
    private Integer vip_price;
    @Column(nullable = false)
    private Integer vip_ticket_seats;

}
