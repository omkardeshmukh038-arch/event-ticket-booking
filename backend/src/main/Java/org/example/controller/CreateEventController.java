package org.example.controller;

import org.apache.coyote.Response;
import org.example.entity.CreateEvent;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:63342")
public class CreateEventController {

    @PostMapping("/create-event")
    public ResponseEntity<CreateEvent> createEvent(@RequestBody CreateEvent createEvent){

        System.out.println("Events Created");

        return ResponseEntity.ok(createEvent);
    }
}
