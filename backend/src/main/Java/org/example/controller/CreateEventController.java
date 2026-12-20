package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.example.entity.CreateEvent;
import org.example.service.CreateEventService;
import org.springframework.http.HttpRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class CreateEventController {

    private CreateEventService createEventService;

    public CreateEventController(CreateEventService createEventService) {
        this.createEventService = createEventService;
    }

    @PostMapping("/create-event")
    public ResponseEntity<CreateEvent> createEvent(@RequestBody CreateEvent createEvent, HttpServletRequest request){
        HttpSession session = request.getSession(false);

        if(session == null){
            return ResponseEntity.status(401).build();
        }

        Long organizerId =
                (Long) session.getAttribute("userId");

        String role =
                (String) session.getAttribute("role");

        if (organizerId == null) {
            return ResponseEntity.status(401).build();
        }

        if (!"Organizer".equals(role)) {
            return ResponseEntity.status(403).build();
        }


        createEventService.createEvent(createEvent,organizerId);

        return ResponseEntity.ok(createEvent);
    }

    @PostMapping("/display-all-events")
    public ResponseEntity<List<CreateEvent>> getAllEvents(){

        return ResponseEntity.ok(createEventService.getAllEvents());

    }
}
