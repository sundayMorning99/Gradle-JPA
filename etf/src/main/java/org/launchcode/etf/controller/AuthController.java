package org.launchcode.etf.controller;

import java.security.Principal;
import java.util.List;

import org.launchcode.etf.dto.ChangePasswordRequest;
import org.launchcode.etf.dto.CreateUserRequest;
import org.launchcode.etf.dto.RegisterRequest;
import org.launchcode.etf.dto.UpdateUserRequest;
import org.launchcode.etf.model.User;
import org.launchcode.etf.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Registration endpoint
    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        if(request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Request body is required");
        }

        if(request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username is required");
        }

        if(request.getPassword() == null || request.getPassword().trim().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password is required");
        }

        String trimmedUsername = request.getUsername().trim();

        // Check if username already exists
        if(userRepository.findByUsername(trimmedUsername).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Username already exists");
        }

        User user = new User();
        user.setUsername(trimmedUsername);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER"); // Default role for registration

        User savedUser = userRepository.save(user);
        savedUser.setPassword(null); // Don't return password
        return savedUser;
    }

    // Check authentication status
    @GetMapping("/check-auth")
    public Object checkAuthentication(Authentication authentication) {
        if (authentication != null && authentication.isAuthenticated() && 
            !authentication.getName().equals("anonymousUser")) {
            
            User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
            user.setPassword(null);
            return user;
        }
        return new AuthStatus(false, null);
    }

    // Manual logout endpoint (though Spring Security handles /api/auth/logout automatically)
    @PostMapping("/logout")
    public Object logout(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        return new AuthStatus(false, "Logout successful");
    }

    @GetMapping("/user")
    @PreAuthorize("isAuthenticated()")
    public User getCurrentUser(Principal principal) {
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        user.setPassword(null);
        return user;
    }

    @GetMapping("/users") // Fixed duplicate mapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<User> getAllUsers(@RequestParam(required = false) String search){
        List<User> users;
        if(search != null && !search.trim().isEmpty()){
            users = userRepository.searchByUsername(search);
        } else {
            users = userRepository.findAllByOrderByUsername();
        }
        users.forEach(user -> user.setPassword(null));
        return users;
    }

    @GetMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public User getUserById(@PathVariable Long id){
        User user = userRepository.findById(id)
            .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        user.setPassword(null);
        return user;
    }

    @PostMapping("/users") // Fixed mapping - was missing /users
    @PreAuthorize("hasRole('ADMIN')")
    public User createUser(@RequestBody CreateUserRequest request){
        if(request == null){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Request body is required");
        }

        if(request.getUsername() == null || request.getUsername().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username is required");
        }

        if(request.getPassword() == null || request.getPassword().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password is required");
        }

        if(request.getRole() == null || request.getRole().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Role is required");
        }
        
        String trimmedUsername = request.getUsername().trim();

        // Check if username already exists
        if(userRepository.findByUsername(trimmedUsername).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Username already exists");
        }

        User user = new User();
        user.setUsername(trimmedUsername);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole().trim());

        User savedUser = userRepository.save(user);
        savedUser.setPassword(null);
        return savedUser;
    }

    @PutMapping("/change-password")
    @PreAuthorize("isAuthenticated()")
    public void changePassword(@RequestBody ChangePasswordRequest request, Principal principal){
        if(request == null){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Request body is required");
        }

        if(request.getCurrentPassword() == null || request.getCurrentPassword().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current password is required");
        }

        if(request.getNewPassword() == null || request.getNewPassword().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password is required");
        }

        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if(!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @PutMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public User updateUser(@PathVariable Long id, @RequestBody UpdateUserRequest request){
        if(request == null){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Request body is required");
        }

        if(request.getUsername() == null || request.getUsername().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username is required");
        }

        if(request.getRole() == null || request.getRole().trim().isEmpty()){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Role is required");
        }

        User existingUser = userRepository.findById(id)
            .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        String trimmedUsername = request.getUsername().trim();

        if(userRepository.existsByUsernameAndIdNot(trimmedUsername, id)){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username is already taken");
        }

        existingUser.setUsername(trimmedUsername);
        existingUser.setRole(request.getRole().trim());
        
        // Only update password if provided
        if(request.getNewPassword() != null && !request.getNewPassword().trim().isEmpty()) {
            existingUser.setPassword(passwordEncoder.encode(request.getNewPassword()));
        }

        User updatedUser = userRepository.save(existingUser);
        updatedUser.setPassword(null);
        return updatedUser;
    }
    
    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(@PathVariable Long id, Principal principal){
        User currentUser = userRepository.findByUsername(principal.getName())
            .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND, "Current user not found"));

        if(currentUser.getId().equals(id)){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot delete your own account");
        }
        
        if(!userRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }
        
        userRepository.deleteById(id);
    }

    // Helper class for auth status responses
    private static class AuthStatus {
        private final boolean authenticated;
        private final String message;

        public AuthStatus(boolean authenticated, String message) {
            this.authenticated = authenticated;
            this.message = message;
        }

        public boolean isAuthenticated() { return authenticated; }
        public String getMessage() { return message; }
    }
}