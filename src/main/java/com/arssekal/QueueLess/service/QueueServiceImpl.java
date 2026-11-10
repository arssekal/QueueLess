package com.arssekal.QueueLess.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.arssekal.QueueLess.dto.WaitingTicketResponse;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Ticket;
import com.arssekal.QueueLess.enums.TicketStatus;
import com.arssekal.QueueLess.exception.QueueNotFoundException;
import com.arssekal.QueueLess.repository.QueueRepository;
import com.arssekal.QueueLess.repository.TicketRepository;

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
}
