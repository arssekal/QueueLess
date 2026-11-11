package com.arssekal.QueueLess.service;

import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.dto.TicketTrackingResponse;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.QueueStatus;
import com.arssekal.QueueLess.enums.TicketStatus;
import com.arssekal.QueueLess.exception.ActiveTicketExistsException;
import com.arssekal.QueueLess.exception.InvalidTicketStatusException;
import com.arssekal.QueueLess.exception.QueueClosedException;
import com.arssekal.QueueLess.exception.QueueNotFoundException;
import com.arssekal.QueueLess.exception.TicketNotFoundException;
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
        Queue queue = queueRepository.findById(createTicketRequest.queueId())
                .orElseThrow(() -> new QueueNotFoundException(createTicketRequest.queueId()));
        
        if(queue.getStatus() != QueueStatus.OPEN) {
            throw new QueueClosedException();
        }
        boolean ticketExists = ticketRepository.existsByQueue_IdAndVisitorIdentifierAndStatusIn(
            createTicketRequest.queueId(),
            createTicketRequest.visitorIdentifier(),
            List.of(TicketStatus.WAITING, TicketStatus.CALLED)
        );
        if(ticketExists) {
            throw new ActiveTicketExistsException();
        }
        queue.setLastIssuedNumber(queue.getLastIssuedNumber() + 1);

        Ticket ticket = Ticket.builder()
                .ticketNumber(queue.getLastIssuedNumber())
                .trackingToken(UUID.randomUUID().toString())
                .visitorIdentifier(createTicketRequest.visitorIdentifier())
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

    @Override
    public TicketTrackingResponse  trackTicket(String trackingToken) {
        Ticket ticket = ticketRepository.findByTrackingToken(trackingToken)
                .orElseThrow(() -> new TicketNotFoundException());
            
        long peopleAhead = 0;
        
        if(ticket.getStatus() == TicketStatus.WAITING) {
            peopleAhead = ticketRepository.countByStatusAndQueueAndTicketNumberLessThan(
                TicketStatus.WAITING,
                ticket.getQueue(),
                ticket.getTicketNumber()
            );
        }

        return TicketTrackingResponse.builder()
                .queueId(ticket.getQueue().getId())
                .ticketNumber(ticket.getTicketNumber())
                .status(ticket.getStatus())
                .peopleAhead(peopleAhead)
                .createdAt(ticket.getCreatedAt())
                .build();
    }

    @Override 
    @Transactional 
    public void markTicketAsCompleted(Long ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new TicketNotFoundException());

        if(ticket.getStatus() != TicketStatus.CALLED) {
            throw new InvalidTicketStatusException("Only called tickets can be marked as completed.");
        }

        ticket.setStatus(TicketStatus.COMPLETED);
        ticketRepository.save(ticket);
    }

    @Override 
    @Transactional 
    public void skipTicket(Long ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new TicketNotFoundException());

        if(ticket.getStatus() != TicketStatus.CALLED) {
            throw new InvalidTicketStatusException("Only called tickets can be skipped.");
        }

        ticket.setStatus(TicketStatus.SKIPPED);
        ticketRepository.save(ticket);
    }
}
