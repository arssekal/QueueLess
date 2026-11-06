package com.arssekal.QueueLess.service;

import com.arssekal.QueueLess.dto.TicketResponse;
import com.arssekal.QueueLess.dto.CreateTicketRequest;

public interface TicketService {
    public TicketResponse  createTicket(CreateTicketRequest createTicketRequest);
}
