package com.arssekal.QueueLess.dto;

import com.arssekal.QueueLess.enums.TicketStatus;
import java.time.LocalDateTime;

public class TicketResponse {
    public Long id;
    public Long queueId;
    public Long ticketNumber;
    public TicketStatus status;
    public String trackingToken;
    public LocalDateTime createdAt;
}
