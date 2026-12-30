package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import lombok.Getter;
import org.example.dto.BookingRequest;
import org.example.entity.BookedTicket;
import org.example.entity.CreateEvent;
import org.example.service.BookedEventService;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class BookedTicketController {

    private BookedEventService bookedEventService;

    public BookedTicketController(BookedEventService bookedEventService) {
        this.bookedEventService = bookedEventService;
    }

    @PostMapping("/booked-ticket")
    public ResponseEntity<?> SaveEvent(@RequestBody BookingRequest bookedTicket, HttpServletRequest request){
        HttpSession session = request.getSession(false);
        if(session == null){
            return ResponseEntity.status(401).build();
        }

        Long userId = (Long) session.getAttribute("userId");
//        String role = (String) session.getAttribute("role");

        if(userId == null){
            return ResponseEntity.status(401).build();
        }

//        if(!"Attendee".equals(role)){
//            return ResponseEntity.status(405).build();
//        }

        System.out.print(bookedTicket.getEventId());
        return ResponseEntity.ok(bookedEventService.saveEvent(bookedTicket,userId));
    }

    @PostMapping("/getAllEvents")
    public ResponseEntity<List<BookedTicket>> getAllEvents(HttpServletRequest request){

        HttpSession session = request.getSession(false);

        System.out.println("SESSION: " + session);

        if (session == null) {
            return ResponseEntity.status(401).build();
        }

        Long id = (Long) session.getAttribute("userId");

        System.out.println("USER ID: " + id);

        if (id == null) {
            return ResponseEntity.status(401).build();
        }

        List<BookedTicket> events = bookedEventService.findBookedEventsByUserId(id);

        System.out.println("EVENTS FOUND: " + events.size());

        return ResponseEntity.ok(events);
    }
}
