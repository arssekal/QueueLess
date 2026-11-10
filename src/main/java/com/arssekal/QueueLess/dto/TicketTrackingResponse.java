package com.arssekal.QueueLess.dto;

import java.time.LocalDateTime;

import com.arssekal.QueueLess.enums.TicketStatus;

import lombok.Builder;

@Builder 
public record TicketTrackingResponse(
    Long queueId,
    Long ticketNumber,
    TicketStatus status,
    LocalDateTime createdAt,
    long peopleAhead
) {
}
