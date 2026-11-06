package com.arssekal.QueueLess.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateTicketRequest {
    @NotNull (message = "queueId cannot be null")
    public Long queueId;

    @NotBlank (message = "visitorIdentifier cannot be empty")
    public String visitorIdentifier;
}
