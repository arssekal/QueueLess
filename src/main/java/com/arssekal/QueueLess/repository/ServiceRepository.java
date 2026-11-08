package com.arssekal.QueueLess.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arssekal.QueueLess.entity.Service;

public interface ServiceRepository extends JpaRepository<Service, Long> {

}
