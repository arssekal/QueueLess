package com.arssekal.QueueLess.entity;

import java.util.List;

import org.hibernate.annotations.ColumnDefault;

import com.arssekal.QueueLess.enums.QueueStatus;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Setter;

@Entity 
@Getter 
@Setter 
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Queue {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull (message = "queue status cannot be empty")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private QueueStatus status = QueueStatus.OPEN; 

    @ColumnDefault("0")
    @NotNull (message = "last issued number cannot be null") 
    @Column (nullable = false)
    @Builder.Default
    private Long lastIssuedNumber = 0L;

    @OneToOne
    @JoinColumn(name = "service_id", unique = true, nullable = false)
    @NotNull (message = "service cannot be null")
    private Service service;

    @OneToMany(mappedBy = "queue", cascade = CascadeType.ALL)
    private List<Ticket> tickets;
}
