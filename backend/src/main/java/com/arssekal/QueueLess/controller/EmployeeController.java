
package com.arssekal.QueueLess.controller;

import com.arssekal.QueueLess.dto.EmployeeProfileResponse;
import com.arssekal.QueueLess.service.EmployeeProfileService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeProfileService employeeProfileService;

    public EmployeeController(EmployeeProfileService employeeProfileService) {
        this.employeeProfileService = employeeProfileService;
    }

    @GetMapping("/me")
    public ResponseEntity<EmployeeProfileResponse> getCurrentEmployee(Authentication authentication) {

        return ResponseEntity.ok(
            employeeProfileService.getProfile(authentication.getName())
        );
    }
}
