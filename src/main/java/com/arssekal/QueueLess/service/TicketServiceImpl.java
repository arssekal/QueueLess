package com.arssekal.QueueLess.service;

import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.QueueStatus;
import com.arssekal.QueueLess.enums.TicketStatus;
import com.arssekal.QueueLess.repository.QueueRepository;
import com.arssekal.QueueLess.repository.TicketRepository;
import java.util.UUID;

import org.springframework.stereotype.Service;

import java.util.List;

import jakarta.transaction.Transactional;


import com.arssekal.QueueLess.dto.CreateTicketRequest;

@Service 
public class TicketServiceImpl implements TicketService {
    private final TicketRepository ticketRepository;
    private final QueueRepository queueRepository;

    public TicketServiceImpl(TicketRepository ticketRepository, QueueRepository queueRepository) {
        this.ticketRepository = ticketRepository;
        this.queueRepository = queueRepository;
    }

    @Override 
    @Transactional 
    public TicketResponse createTicket(CreateTicketRequest createTicketRequest) {
        Queue queue = queueRepository.findById(createTicketRequest.queueId)
                .orElseThrow(() -> new RuntimeException("Queue not found"));
        
        if(queue.getStatus() == QueueStatus.CLOSED) {
            throw new RuntimeException("Queue is not open");
        }
        boolean ticketExists = ticketRepository.existsByQueue_IdAndVisitorIdentifierAndStatusIn(
            createTicketRequest.queueId,
            createTicketRequest.visitorIdentifier,
            List.of(TicketStatus.WAITING, TicketStatus.CALLED)
        );
        if(ticketExists) {
            throw new RuntimeException("Visitor already has a ticket in the queue");
        }
        queue.setLastIssuedNumber(queue.getLastIssuedNumber() + 1);

        Ticket ticket = Ticket.builder()
                .ticketNumber(queue.getLastIssuedNumber())
                .trackingToken(UUID.randomUUID().toString())
                .visitorIdentifier(createTicketRequest.visitorIdentifier)
                .queue(queue)
                .build();
        Ticket savedTicket = ticketRepository.save(ticket);

        return TicketResponse.builder()
                .id(savedTicket.getId())
                .queueId(savedTicket.getQueue().getId())
                .ticketNumber(savedTicket.getTicketNumber())
                .status(savedTicket.getStatus())
                .trackingToken(savedTicket.getTrackingToken())
                .createdAt(savedTicket.getCreatedAt())
                .build();
    }
}
