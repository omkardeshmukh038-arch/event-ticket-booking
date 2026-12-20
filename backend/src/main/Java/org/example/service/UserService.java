package org.example.service;


import org.example.dto.SignInRequest;
import org.example.entity.User;
import org.example.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User saveUser(User user){
        return userRepository.save(user);
    }

    public User getUser(SignInRequest user){
        User user1 = userRepository.findByEmail(user.getEmail());
        if(user1 != null && user.getPassword().equals(user1.getPassword())){
            return user1;
        }
        return null;
    }
}
