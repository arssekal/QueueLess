package com.arssekal.QueueLess.entity;

import java.time.LocalDateTime;

import com.arssekal.QueueLess.enums.TicketStatus;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Getter;
import lombok.Setter;

@Entity 
@Getter 
@Setter 
public class Ticket {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long ticketNumber;
    @Enumerated(EnumType.STRING)
    private TicketStatus status;
    private String visitorIdentifier;
    private String trackingToken;
    private LocalDateTime createdAt;

    @ManyToOne 
    @JoinColumn(name = "queue_id") // foreign key in Ticket table
    private Queue queue;
}
