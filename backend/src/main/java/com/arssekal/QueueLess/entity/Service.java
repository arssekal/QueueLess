package com.arssekal.QueueLess.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Getter 
@Setter 
@NoArgsConstructor 
@AllArgsConstructor 
@Builder 
public class Service {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; 
    @Size(min = 3, message = "service name must contain at least 3 characters")
    @NotBlank(message = "service name cannot be empty")
    private String name; 
    private String description; 
    
    @ManyToOne
    @JoinColumn(name ="institution_id", nullable = false)
    private Institution institution;

    @OneToOne (mappedBy = "service", cascade = CascadeType.ALL)
    private Queue queue;
}
