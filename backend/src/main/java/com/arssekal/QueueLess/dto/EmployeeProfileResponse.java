
package com.arssekal.QueueLess.dto;

public record EmployeeProfileResponse(
    Long id,
    String fullName,
    String email,
    Long institutionId,
    String institutionName
) {}
