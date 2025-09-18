package org.launchcode.etf.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "etf")
public class Etf {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ticker;

    @Column(nullable =false)
    private String description;

    @Column(name = "asset_class", nullable = false)
    private String assetClass;
    
    @Column(name = "expense_ratio", precision = 6, scale = 4, nullable = false)
    private BigDecimal expenseRatio;

    @Column(name = "user_id", nullable = false)
    private Long userId;  

    @Column(name = "is_public", nullable = false)
    private boolean isPublic;

    public Etf(){}

    public Etf(Long id, String ticker, String description, String assetClass, BigDecimal expenseRatio, Long userId, boolean isPublic) {
        this.id = id;
        this.ticker = ticker;
        this.description = description;
        this.assetClass = assetClass;
        this.expenseRatio = expenseRatio;
        this.userId = userId;
        this.isPublic = isPublic;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTicker() {
        return ticker;
    }

    public void setTicker(String ticker) {
        this.ticker = ticker;
    }

    public String getDescription(){return description;}
    public void setDescription(String description){this.description = description;}

    public String getAssetClass() {
        return assetClass;
    }

    public void setAssetClass(String assetClass) {
        this.assetClass = assetClass;
    }

    public BigDecimal getExpenseRatio() {
        return expenseRatio;
    }

    public void setExpenseRatio(BigDecimal expenseRatio) {
        this.expenseRatio = expenseRatio;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public boolean getIsPublic(){return isPublic;}

    public void setIsPublic(boolean isPublic){this.isPublic = isPublic;}
}
