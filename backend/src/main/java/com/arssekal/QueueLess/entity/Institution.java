package com.arssekal.QueueLess.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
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
@AllArgsConstructor 
@NoArgsConstructor 
@Builder 
public class Institution {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; 
    @Size(min = 3, message = "institution name must contain at least 3 characters")
    @NotBlank(message = "institution name cannot be empty")
    private String name; 
    @Size(min = 3, message = "institution city name must contain at least 3 characters")
    @NotBlank(message = "institution city cannot be empty")
    private String city;

    @OneToMany(mappedBy = "institution", cascade = CascadeType.ALL)
    private List<Service> services;
}
