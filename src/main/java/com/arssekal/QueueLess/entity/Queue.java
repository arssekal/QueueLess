package com.arssekal.QueueLess.entity;

import java.util.List;

import org.hibernate.annotations.ColumnDefault;

import com.arssekal.QueueLess.enums.QueueStatus;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import lombok.Getter;
import lombok.Setter;

@Entity 
@Getter 
@Setter 
public class Queue {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING)
    private QueueStatus status; 

    @ColumnDefault("0")
    private Long lastIssuedNumber;

    @OneToOne
    @JoinColumn(name = "service_id")
    private Service service;

    @OneToMany(mappedBy = "queue", cascade = CascadeType.ALL)
    private List<Ticket> tickets;
}
