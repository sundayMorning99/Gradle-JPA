package org.launchcode.etf.controller;

import org.launchcode.etf.repository.EtfRepository;
import org.launchcode.etf.repository.UserRepository;
import org.launchcode.etf.model.Etf;
import org.launchcode.etf.model.User;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/etfs")
public class EtfController {
    private final EtfRepository etfRepository;
    private final UserRepository userRepository;

    public EtfController(EtfRepository etfRepository, UserRepository userRepository) {
        this.etfRepository = etfRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public List<Etf> getAllEtfs(@RequestParam(required = false) String search, @RequestParam(required = false) String sortBy, Principal principal) {
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (search != null && !search.trim().isEmpty()) {
            if (isAdmin) {
                if ("assetClass".equals(sortBy)) {
                    return etfRepository.searchAllByTickerOrDescriptionOrderByAssetClass(search);
                } else {
                    return etfRepository.searchAllByTickerOrDescription(search);
                }
            } else {
                if ("assetClass".equals(sortBy)) {
                    return etfRepository.searchByUserIdOrPublicAndTickerOrDescriptionOrderByAssetClass(user.getId(), search);
                } else {
                    return etfRepository.searchByUserIdOrPublicAndTickerOrDescription(user.getId(), search);
                }
            }
        }

        if (sortBy != null && !sortBy.trim().isEmpty()) {
            if (isAdmin) {
                if ("assetClass".equals(sortBy)) {
                    return etfRepository.findAllByOrderByAssetClass();
                } else {
                    return etfRepository.findAllByOrderByTicker();
                }
            } else {
                if ("assetClass".equals(sortBy)) {
                    return etfRepository.findByUserIdOrPublicOrderByAssetClass(user.getId());
                } else {
                    return etfRepository.findByUserIdOrPublic(user.getId());
                }
            }
        }

        if (isAdmin) {
            return etfRepository.findAllByOrderByTicker();
        } else {
            return etfRepository.findByUserIdOrPublic(user.getId());
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public Etf getEtf(@PathVariable Long id, Principal principal) {
        Etf etf = etfRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "ETF not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !etf.getUserId().equals(user.getId()) && !etf.getIsPublic()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        return etf;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public Etf createEtf(@RequestBody Etf etf, Principal principal) {
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        etf.setUserId(user.getId());
        etf.setId(null);
        return etfRepository.save(etf);
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public Etf updateEtf(@PathVariable Long id, @RequestBody Etf etf, Principal principal) {
        Etf existingEtf = etfRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "ETF not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !existingEtf.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        etf.setId(id);
        etf.setUserId(existingEtf.getUserId());
        return etfRepository.save(etf);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public void deleteEtf(@PathVariable Long id, Principal principal) {
        Etf etf = etfRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "ETF not found"));
        
        User user = userRepository.findByUsername(principal.getName())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        boolean isAdmin = "ADMIN".equals(user.getRole());
        
        if (!isAdmin && !etf.getUserId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Access denied");
        }
        
        etfRepository.deleteById(id);
    }
}
