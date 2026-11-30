
package com.arssekal.QueueLess.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
    name = "employee",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_employee_email",
        columnNames = "email"
    )
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "institution_id", nullable = false)
    private Institution institution;
}
