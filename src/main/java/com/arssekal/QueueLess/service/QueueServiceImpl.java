package com.arssekal.QueueLess.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.arssekal.QueueLess.dto.WaitingTicketResponse;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.TicketStatus;
import com.arssekal.QueueLess.exception.ActiveTicketExistsException;
import com.arssekal.QueueLess.exception.CalledTicketAlreadyExistsException;
import com.arssekal.QueueLess.exception.NoWaitingTicketsException;
import com.arssekal.QueueLess.exception.QueueNotFoundException;
import com.arssekal.QueueLess.repository.QueueRepository;
import com.arssekal.QueueLess.repository.TicketRepository;

import jakarta.transaction.Transactional;

@Service 
public class QueueServiceImpl implements QueueService {
    private final TicketRepository ticketRepository;
    private final QueueRepository queueRepository;

    public QueueServiceImpl(TicketRepository ticketRepository, QueueRepository queueRepository) {
        this.ticketRepository = ticketRepository;
        this.queueRepository = queueRepository;
    }
    
    @Override
    public List<WaitingTicketResponse> getWaitingTicketsForQueue(Long queueId) {
        Queue queue = queueRepository.findById(queueId)
                .orElseThrow(() -> new QueueNotFoundException(queueId));

        List<Ticket> waitingTickets = ticketRepository.findByQueueAndStatusOrderByTicketNumberAsc(queue, TicketStatus.WAITING);
        
        return waitingTickets.stream()
                .map(ticket -> new WaitingTicketResponse(ticket.getTicketNumber(), ticket.getStatus(), ticket.getCreatedAt()))
                .toList();    
    }

    @Override 
    @Transactional 
    public WaitingTicketResponse callNextTicket(Long queueId) {
        Queue queue = queueRepository.findById(queueId)
                .orElseThrow(() -> new QueueNotFoundException(queueId));

        boolean calledTicketExists = ticketRepository.existsByQueueAndStatus(queue, TicketStatus.CALLED);
        if(calledTicketExists) {
            throw new CalledTicketAlreadyExistsException();
        }
        Ticket nextTicket = ticketRepository.findFirstByQueueAndStatusOrderByTicketNumberAsc(queue, TicketStatus.WAITING)
                                            .orElseThrow(() -> new NoWaitingTicketsException());
        nextTicket.setStatus(TicketStatus.CALLED);
        ticketRepository.save(nextTicket);

        return WaitingTicketResponse.builder()
                .ticketNumber(nextTicket.getTicketNumber())
                .status(nextTicket.getStatus())
                .createdAt(nextTicket.getCreatedAt())
                .build();
    }
}
