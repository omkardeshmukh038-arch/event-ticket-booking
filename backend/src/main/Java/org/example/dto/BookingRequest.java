package org.example.dto;


import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor

public class BookingRequest {

    private Long eventId;
    private Integer general_quantity;
    private Integer vip_quantity;
    private Integer total_amount;
}
