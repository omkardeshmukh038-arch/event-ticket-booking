package org.example.service;

import org.example.entity.CreateEvent;
import org.example.entity.User;
import org.example.repository.CreateEventRepository;
import org.example.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CreateEventService {

    private CreateEventRepository createEventRepository;
    private UserRepository userRepository;

    public CreateEventService(CreateEventRepository createEventRepository, UserRepository userRepository) {
        this.createEventRepository = createEventRepository;
        this.userRepository = userRepository;
    }

    public void createEvent(CreateEvent createEvent, Long organizerId){
        User user = userRepository.findById(organizerId).orElse(null);
        createEvent.setOrganizer(user);
        createEvent.setTotal_amount(0);

        System.out.println(createEvent.getTotal_amount());

        createEventRepository.save(createEvent);
    }


    public List<CreateEvent> getAllEvents(){
        return createEventRepository.findAll();
    }


    public CreateEvent findById(Long eventId) {
        return createEventRepository.findById(eventId).orElseThrow(() -> new RuntimeException("Event not found"));
    }
}
