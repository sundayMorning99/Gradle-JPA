package org.launchcode.etf.specification;

import org.launchcode.etf.model.User;
import org.springframework.data.jpa.domain.Specification;

public class UserSpecification {
    
    public static Specification<User> hasSearchTerm(String searchTerm) {
        return (root, query, criteriaBuilder) -> {
            if (searchTerm == null || searchTerm.isEmpty()) {
                return criteriaBuilder.conjunction();
            }

            String likePattern = "%" + searchTerm.toLowerCase() + "%";
            return criteriaBuilder.like(criteriaBuilder.lower(root.get("username")), likePattern);
        };
    }
}

