package com.arssekal.QueueLess.dto;

import java.time.LocalDateTime;

import com.arssekal.QueueLess.enums.TicketStatus;

import lombok.Builder;

@Builder 
public record WaitingTicketResponse(Long ticketNumber, TicketStatus status, LocalDateTime createdAt) {}
