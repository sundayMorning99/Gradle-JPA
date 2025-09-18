package org.launchcode.etf.repository;

import org.launchcode.etf.model.Etf;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query; 
import org.springframework.data.repository.query.Param;
import java.util.List;

@Repository
public interface EtfRepository extends JpaRepository<Etf, Long> {
       List<Etf> findAllByOrderByTicker();
       List<Etf> findByUserIdOrderByTicker(Long userId);
       List<Etf> findByIsPublicTrueOrderByTicker();
       List<Etf> findAllByOrderByAssetClass();

       @Query("SELECT e FROM Etf e WHERE e.userId = :userId OR e.isPublic = true ORDER BY e.ticker")
       List<Etf> findByUserIdOrPublic(@Param("userId") Long userId);

       // For admin search without restriction
       @Query("SELECT e FROM Etf e WHERE (e.ticker LIKE %:query% OR e.description LIKE %:query%) ORDER BY e.ticker")
       List<Etf> searchAllByTickerOrDescription(@Param("query") String query);

       @Query("SELECT e FROM Etf e WHERE (e.ticker LIKE %:query% OR e.description LIKE %:query%) ORDER BY e.assetClass")
       List<Etf> searchAllByTickerOrDescriptionOrderByAssetClass(@Param("query") String query);

       // For user search
       @Query("SELECT e FROM Etf e WHERE (e.userId = :userId OR e.isPublic = true) AND (e.ticker LIKE %:query% OR e.description LIKE %:query%) ORDER BY e.ticker")
       List<Etf> searchByUserIdOrPublicAndTickerOrDescription(@Param("userId") Long userId, @Param("query") String query);

       @Query("SELECT e FROM Etf e WHERE (e.userId = :userId OR e.isPublic = true) AND (e.ticker LIKE %:query% OR e.description LIKE %:query%) ORDER BY e.assetClass")
       List<Etf> searchByUserIdOrPublicAndTickerOrDescriptionOrderByAssetClass(@Param("userId") Long userId, @Param("query") String query);

       @Query("SELECT e FROM Etf e WHERE e.userId = :userId OR e.isPublic = true ORDER BY e.assetClass")
       List<Etf> findByUserIdOrPublicOrderByAssetClass(@Param("userId") Long userId);
}




