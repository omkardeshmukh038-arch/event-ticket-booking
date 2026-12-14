package org.example.controller;

import org.example.entity.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:63342")
public class SignUpController {

    @PostMapping("/signup")
    public ResponseEntity<User> createUser(@RequestBody User user){

        return ResponseEntity.ok(user);

    }
}
