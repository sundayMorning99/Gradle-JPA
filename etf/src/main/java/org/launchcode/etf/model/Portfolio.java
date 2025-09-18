package org.launchcode.etf.model;

import jakarta.persistence.*;

@Entity
@Table(name = "portfolio")
public class Portfolio {

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "is_public", nullable = false)
    private boolean isPublic;

    public Portfolio() {}

    public Portfolio(Long id, String name, Long userId, boolean isPublic) {
        this.id = id;
        this.name = name;
        this.userId = userId;
        this.isPublic = isPublic;
    }

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }   

    public void setName(String name) {
        this.name = name;
    }
    public Long getUserId() {
        return userId;
    }
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    public boolean getIsPublic() {
        return isPublic;
    }    

    public void setIsPublic(boolean isPublic) {
        this.isPublic = isPublic;
    } 
}
