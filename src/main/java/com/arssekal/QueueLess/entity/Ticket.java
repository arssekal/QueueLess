package com.arssekal.QueueLess.entity;

import java.time.LocalDateTime;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import com.arssekal.QueueLess.enums.TicketStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Getter 
@Setter 
@Builder 
@NoArgsConstructor
@AllArgsConstructor
@Table (
    name = "ticket",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_ticket_queue_number",
            columnNames = {"queue_id", "ticket_number"}
        )
    }
)
@EntityListeners(AuditingEntityListener.class)
public class Ticket {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column (nullable = false)
    @NotNull (message = "ticket number cannot be null")
    private Long ticketNumber;
    
    @Column (nullable = false)
    @NotNull (message = "ticket status cannot be null")
    @Enumerated(EnumType.STRING)
    @Builder.Default
    private TicketStatus status = TicketStatus.WAITING;

    @NotNull (message = "visitor identifier cannot be null")
    @Column (nullable = false)
    private String visitorIdentifier;

    @Column (nullable = false, unique = true)
    @NotNull (message = "tracking token cannot be null")
    private String trackingToken;
    
    @Column (nullable = false)
    @NotNull (message = "creation date cannot be null")
    @CreatedDate 
    private LocalDateTime createdAt;

    @NotNull (message = "queue cannot be null")
    @ManyToOne 
    @JoinColumn(name = "queue_id", nullable = false) // foreign key in Ticket table
    private Queue queue;
}
