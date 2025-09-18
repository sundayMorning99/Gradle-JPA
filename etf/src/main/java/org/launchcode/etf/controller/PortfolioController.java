package org.launchcode.etf.controller;

import org.launchcode.etf.repository.PortfolioRepository;
import org.launchcode.etf.repository.PortfolioEtfRepository;
import org.launchcode.etf.repository.UserRepository;
import org.launchcode.etf.repository.EtfRepository;
import org.launchcode.etf.model.Portfolio;
import org.launchcode.etf.model.Etf;
import org.launchcode.etf.model.User;
import org.launchcode.etf.model.PortfolioEtf;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/portfolios")
public class PortfolioController {
    private final PortfolioRepository portfolioRepository;
    private final PortfolioEtfRepository portfolioEtfRepository;
    private final UserRepository userRepository;
    private final EtfRepository etfRepository;

    public PortfolioController(PortfolioRepository portfolioRepository, 
                              PortfolioEtfRepository portfolioEtfRepository, 
                              UserRepository userRepository, 
                              EtfRepository etfRepository) {
        this.portfolioRepository = portfolioRepository;
        this.portfolioEtfRepository = portfolioEtfRepository;
        this.userRepository = userRepository;
        this.etfRepository = etfRepository;
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public List<Portfolio> getAllPortfolios(@RequestParam(required = false) String search, @RequestParam(required = false) String sortBy, Principal principal) {
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (search != null && !search.trim().isEmpty()) {
            if (isAdmin) {
                if ("userId".equals(sortBy)) {
                    return portfolioRepository.searchAllByNameOrderByUserId(search);
                } else {
                    return portfolioRepository.searchAllByName(search);
                }
            } else {
                if ("userId".equals(sortBy)) {
                    return portfolioRepository.searchByUserIdOrPublicAndNameOrderByUserId(user.getId(), search);
                } else {
                    return portfolioRepository.searchByUserIdOrPublicAndName(user.getId(), search);
                }
            }
        }

        if (sortBy != null && !sortBy.trim().isEmpty()) {
            if (isAdmin) {
                if ("userId".equals(sortBy)) {
                    return portfolioRepository.findAllByOrderByUserId();
                } else {
                    return portfolioRepository.findAllByOrderByName();
                }
            } else {
                if ("userId".equals(sortBy)) {
                    return portfolioRepository.findByUserIdOrPublicOrderByUserId(user.getId());
                } else {
                    return portfolioRepository.findByUserIdOrPublic(user.getId());
                }
            }
        }

        if (isAdmin) {
            return portfolioRepository.findAllByOrderByName();
        } else {
            return portfolioRepository.findByUserIdOrPublic(user.getId());
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public Portfolio getPortfolio(@PathVariable Long id, Principal principal) {
        Portfolio portfolio = portfolioRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Portfolio not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !portfolio.getUserId().equals(user.getId()) && !portfolio.getIsPublic()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        return portfolio;
    }

    @GetMapping("/{id}/etfs")
    @PreAuthorize("isAuthenticated()")
    public List<Etf> getPortfolioEtfs(@PathVariable Long id, Principal principal) {
        Portfolio portfolio = portfolioRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Portfolio not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !portfolio.getUserId().equals(user.getId()) && !portfolio.getIsPublic()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        return portfolioEtfRepository.findEtfsByPortfolioId(id);
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public Portfolio createPortfolio(@RequestBody Portfolio portfolio, Principal principal) {
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        portfolio.setUserId(user.getId());
        portfolio.setId(null);
        return portfolioRepository.save(portfolio);
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public Portfolio updatePortfolio(@PathVariable Long id, @RequestBody Portfolio portfolio, Principal principal) {
        Portfolio existingPortfolio = portfolioRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Portfolio not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !existingPortfolio.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        portfolio.setId(id);
        portfolio.setUserId(existingPortfolio.getUserId());
        return portfolioRepository.save(portfolio);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public void deletePortfolio(@PathVariable Long id, Principal principal) {
        Portfolio portfolio = portfolioRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Portfolio not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !portfolio.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        portfolioRepository.deleteById(id);
    }

    @PostMapping("/{portfolioId}/etfs/{etfId}")
    @PreAuthorize("isAuthenticated()")
    public void addEtfToPortfolio(@PathVariable Long portfolioId, @PathVariable Long etfId, Principal principal) {
        Portfolio portfolio = portfolioRepository.findById(portfolioId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Portfolio not found"));
        
        Etf etf = etfRepository.findById(etfId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "ETF not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !portfolio.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        if (portfolioEtfRepository.existsByPortfolioIdAndEtfId(portfolioId, etfId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "ETF already in portfolio");
        }
        
        PortfolioEtf portfolioEtf = new PortfolioEtf(null, portfolioId, etfId);
        portfolioEtfRepository.save(portfolioEtf);
    }

    @DeleteMapping("/{portfolioId}/etfs/{etfId}")
    @PreAuthorize("isAuthenticated()")
    @Transactional
    public void removeEtfFromPortfolio(@PathVariable Long portfolioId, @PathVariable Long etfId, Principal principal) {
        Portfolio portfolio = portfolioRepository.findById(portfolioId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Portfolio not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !portfolio.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        portfolioEtfRepository.deleteByPortfolioIdAndEtfId(portfolioId, etfId);
    }
}

