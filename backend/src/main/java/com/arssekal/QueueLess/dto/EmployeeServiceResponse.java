
package com.arssekal.QueueLess.dto;

import com.arssekal.QueueLess.enums.QueueStatus;

public record EmployeeServiceResponse(
    Long serviceId,
    String serviceName,
    String description,
    Long queueId,
    QueueStatus queueStatus
) {}
