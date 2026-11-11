package com.arssekal.QueueLess.service;

import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.dto.TicketTrackingResponse;
import com.arssekal.QueueLess.dto.CreateTicketRequest;

public interface TicketService {
    TicketResponse  createTicket(CreateTicketRequest createTicketRequest);
    TicketTrackingResponse  trackTicket(String trackingToken);
    void markTicketAsCompleted(Long ticketId);
    void skipTicket(Long ticketId);
}
