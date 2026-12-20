package org.example.controller;

import org.example.dto.SignInRequest;
import org.example.entity.User;
import org.example.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signup")
    public ResponseEntity<User> createUser(@RequestBody User user,HttpServletRequest request){

        User user1 = userService.saveUser(user);

        if (user1 != null) {

            HttpSession session = request.getSession();

            request.changeSessionId();

            session.setAttribute("userId", user1.getId());
            session.setAttribute("role", user1.getRole());

            return ResponseEntity.status(201).build();
        }
        return ResponseEntity.ok(user1);
    }

    @PostMapping("/signin")
    public ResponseEntity<?> getUser(@RequestBody SignInRequest user,HttpServletRequest request){
        User user1 = userService.getUser(user);
        if(user1 != null){

            HttpSession session = request.getSession();
            request.changeSessionId();

            session.setAttribute("userId", user1.getId());
            session.setAttribute("role", user1.getRole());

            return ResponseEntity.ok().build();
        }
        return ResponseEntity.status(401).build();
    }
}
