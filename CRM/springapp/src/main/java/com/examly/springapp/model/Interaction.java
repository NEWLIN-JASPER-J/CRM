package com.examly.springapp.model;

import java.time.LocalDateTime;

import org.springframework.jmx.export.annotation.ManagedNotifications;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
public class Interaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @NotNull(message="Customer ID is required")
    private long customerId;

    @NotNull(message="Interaction type is required")
    @Enumerated(EnumType.STRING)
    private InteractionType interactionType;

    private LocalDateTime interactionDate=LocalDateTime.now();

    @NotBlank(message="Description is required")
    private String description;

    @NotNull(message="Status is required")
    @Enumerated(EnumType.STRING)
    private InteractionStatus status;

    public Interaction() {
    }

    public long getId() {
        return id;
    }
    public void setId(long id) {
        this.id = id;
    }
    public long getCustomerId() {
        return customerId;
    }
    public void setCustomerId(long customerId) {
        this.customerId = customerId;
    }
    public InteractionType getInteractionType() {
        return interactionType;
    }
    public void setInteractionType(InteractionType interactionType) {
        this.interactionType = interactionType;
    }
    public LocalDateTime getInteractionDate() {
        return interactionDate;
    }
    public void setInteractionDate(LocalDateTime interactionDate) {
        this.interactionDate = interactionDate;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public InteractionStatus getStatus() {
        return status;
    }
    public void setStatus(InteractionStatus status) {
        this.status = status;
    }

}
