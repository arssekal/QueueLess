package com.arssekal.QueueLess.repository;

import java.util.List;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.arssekal.QueueLess.entity.Service;

public interface ServiceRepository extends JpaRepository<Service, Long> {
    @EntityGraph(attributePaths = "queue")
    List<Service> findByInstitution_IdOrderByNameAsc(
        Long institutionId
    );

}
