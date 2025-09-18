package org.launchcode.etf.repository;

import org.launchcode.etf.model.PortfolioEtf;
import org.launchcode.etf.model.Etf;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PortfolioEtfRepository extends JpaRepository<PortfolioEtf, Long> {
    @Query("SELECT e FROM Etf e JOIN PortfolioEtf pe ON e.id = pe.etfId WHERE pe.portfolioId = :portfolioId")
    List<Etf> findEtfsByPortfolioId(@Param("portfolioId") Long portfolioId);

    boolean existsByPortfolioIdAndEtfId(Long portfolioId, Long etfId);

    void deleteByPortfolioIdAndEtfId(Long portfolioId, Long etfId);
}
