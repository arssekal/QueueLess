package com.arssekal.QueueLess.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import com.arssekal.QueueLess.entity.Queue;

import jakarta.persistence.LockModeType;

public interface QueueRepository extends JpaRepository<Queue, Long> {
    @Lock (LockModeType.PESSIMISTIC_WRITE)
    Optional<Queue> findById(Long queueId);

    Optional<Queue> findQueueById(Long queueId);

    Optional<Queue> findByIdAndService_Institution_Id(
        Long queueId,
        Long institutionId
    );
}
