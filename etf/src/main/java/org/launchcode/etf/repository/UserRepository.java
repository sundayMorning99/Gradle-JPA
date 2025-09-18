package org.launchcode.etf.repository;

import org.launchcode.etf.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query; 
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;


@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional <User> findByUsername(String username);

    List<User> findAllByOrderByUsername();
    
    @Query("SELECT u FROM User u WHERE u.username LIKE %:query% ORDER BY u.username")
    List<User> searchByUsername(@Param("query") String query);

    @Query("SELECT COUNT(u) > 0 FROM User u WHERE u.username = :username AND u.id != :excludeId")
    boolean existsByUsernameAndIdNot(@Param("username") String username, @Param("excludeId") Long excludeId);
}   


