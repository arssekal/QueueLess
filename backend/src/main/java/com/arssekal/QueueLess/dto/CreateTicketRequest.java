package com.arssekal.QueueLess.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateTicketRequest(
    @NotNull(message = "queueId cannot be null") Long queueId,
    @NotBlank(message = "visitorIdentifier cannot be empty") String visitorIdentifier
) {
}
