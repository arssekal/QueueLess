package com.arssekal.QueueLess.service;

import com.arssekal.QueueLess.dto.WaitingTicketResponse;
import java.util.List;

public interface QueueService {
    List<WaitingTicketResponse> getWaitingTicketsForQueue(Long queueId);
    WaitingTicketResponse callNextTicket(Long queueId);
}
