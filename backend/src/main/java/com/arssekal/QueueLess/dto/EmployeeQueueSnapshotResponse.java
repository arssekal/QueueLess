
package com.arssekal.QueueLess.dto;

import java.util.List;
import com.arssekal.QueueLess.enums.QueueStatus;

public record EmployeeQueueSnapshotResponse(
    Long queueId,
    QueueStatus queueStatus,
    long waitingCount,
    long completedCount,
    long skippedCount,
    EmployeeQueueTicketResponse currentlyCalled,
    List<EmployeeQueueTicketResponse> waitingTickets
) {}
