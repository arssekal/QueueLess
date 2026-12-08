
package com.arssekal.QueueLess.dto;

import java.time.LocalDateTime;
import com.arssekal.QueueLess.enums.TicketStatus;

public record EmployeeQueueTicketResponse(
    Long id,
    Long ticketNumber,
    TicketStatus status,
    LocalDateTime createdAt
) {}
