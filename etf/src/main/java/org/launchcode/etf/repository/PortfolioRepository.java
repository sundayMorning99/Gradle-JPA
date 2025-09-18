package org.launchcode.etf.repository;

import org.launchcode.etf.model.Portfolio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
    List<Portfolio> findAllByOrderByName();
    List<Portfolio> findByUserIdOrderByName(Long userId);
    List<Portfolio> findByIsPublicTrueOrderByName();
    List<Portfolio> findAllByOrderByUserId();

    @Query("SELECT p FROM Portfolio p WHERE p.userId = :userId OR p.isPublic = true ORDER BY p.name")
    List<Portfolio> findByUserIdOrPublic(@Param("userId") Long userId);

    @Query("SELECT p FROM Portfolio p WHERE p.name LIKE %:query% ORDER BY p.name")
    List<Portfolio> searchAllByName(@Param("query") String query);

    @Query("SELECT p FROM Portfolio p WHERE p.name LIKE %:query% ORDER BY p.userId")
    List<Portfolio> searchAllByNameOrderByUserId(@Param("query") String query);

    @Query("SELECT p FROM Portfolio p WHERE (p.userId = :userId OR p.isPublic = true) AND p.name LIKE %:query% ORDER BY p.name")
    List<Portfolio> searchByUserIdOrPublicAndName(@Param("userId") Long userId, @Param("query") String query);

    @Query("SELECT p FROM Portfolio p WHERE p.userId = :userId OR (p.isPublic = true AND p.name LIKE %:name%) ORDER BY p.userId")
    List<Portfolio> searchByUserIdOrPublicAndNameOrderByUserId(@Param("userId") Long userId, @Param("name") String name);
    
    @Query("SELECT p FROM Portfolio p WHERE p.userId = :userId OR p.isPublic = true ORDER BY p.userId")
    List<Portfolio> findByUserIdOrPublicOrderByUserId(@Param("userId") Long userId);
}
