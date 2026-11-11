package com.arssekal.QueueLess.dto;

import com.arssekal.QueueLess.enums.TicketStatus;

import lombok.Builder;

import java.time.LocalDateTime;

@Builder 
public record TicketResponse(
    Long id,
    Long queueId,
    Long ticketNumber,
    TicketStatus status,
    String trackingToken,
    LocalDateTime createdAt
) {}