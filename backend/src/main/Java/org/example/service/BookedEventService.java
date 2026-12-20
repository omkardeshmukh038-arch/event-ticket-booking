package org.example.service;

import org.example.dto.BookingRequest;
import org.example.entity.BookedTicket;
import org.example.entity.CreateEvent;
import org.example.entity.User;
import org.example.repository.BookedTicketRepository;
import org.example.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookedEventService {

    private BookedTicketRepository bookedTicketRepository;
    private CreateEventService createEventService;
    private UserRepository userRepository;

    public BookedEventService(BookedTicketRepository bookedTicketRepository, CreateEventService createEventService, UserRepository userRepository) {
        this.bookedTicketRepository = bookedTicketRepository;
        this.createEventService = createEventService;
        this.userRepository = userRepository;
    }

    public BookedTicket saveEvent(BookingRequest bookedTicket, Long userId) {
        CreateEvent event = createEventService.findById(bookedTicket.getEventId());
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

        BookedTicket bookedTicket1 = new BookedTicket();

        bookedTicket1.setEvent_id(event);
        bookedTicket1.setGeneral_quantity(bookedTicket.getGeneral_quantity());
        bookedTicket1.setVip_quantity(bookedTicket.getVip_quantity());
        bookedTicket1.setUser_id(user);
        bookedTicket1.setCategory(event.getCategory());
        bookedTicket1.setDate(event.getDate());
        bookedTicket1.setGeneral_price(event.getGeneral_price());
        bookedTicket1.setGeneral_price(event.getGeneral_price());
        bookedTicket1.setGeneral_seats(event.getGeneral_seats());
        bookedTicket1.setImageUrl(event.getImageUrl());
        bookedTicket1.setLocation(event.getLocation());
        bookedTicket1.setName(event.getName());
        bookedTicket1.setTime(event.setTime());
        bookedTicket1.setVip_price(event.getVip_price());
        bookedTicket1.setVip_seats(event.getVip_seats());

        return bookedTicketRepository.save(bookedTicket1);
    }

    public List<BookedTicket> getAllEvents() {
        return bookedTicketRepository.findAll();
    }
}

