package com.arssekal.QueueLess.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.TicketStatus;

public interface TicketRepository extends JpaRepository<Ticket, Long>{
    boolean existsByQueue_IdAndVisitorIdentifierAndStatusIn(
        Long queueId,
        String visitorIdentifier,
        Collection<TicketStatus> statuses
    );
    
    Optional<Ticket> findByTrackingToken(String trackingToken);

    Optional<Ticket> findFirstByQueueAndStatusOrderByTicketNumberAsc(
        Queue queue,
        TicketStatus status
    );

    boolean existsByQueueAndStatus(Queue queue, TicketStatus status);

    long countByStatusAndQueueAndTicketNumberLessThan(
        TicketStatus status,
        Queue queue,
        long ticketNumber
    );

    List<Ticket> findByQueueAndStatusOrderByTicketNumberAsc(
        Queue queue,
        TicketStatus status
    );
    
    long countByQueueAndStatus(
        Queue queue,
        TicketStatus status
    );
}
