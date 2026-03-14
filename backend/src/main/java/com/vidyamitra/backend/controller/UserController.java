package com.vidyamitra.backend.controller;

import com.vidyamitra.backend.model.UserProfile;
import com.vidyamitra.backend.repository.UserProfileRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    private final UserProfileRepository repo;

    public UserController(UserProfileRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/signup")
    public ResponseEntity<UserProfile> signup(@RequestBody UserProfile user) {
        if (repo.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().build();
        }
        UserProfile saved = repo.save(user);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    public ResponseEntity<UserProfile> login(@RequestBody UserProfile request) {
        Optional<UserProfile> found = repo.findByEmail(request.getEmail());
        if (found.isPresent() && found.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok(found.get());
        }
        return ResponseEntity.status(401).build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserProfile> getById(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }
}
