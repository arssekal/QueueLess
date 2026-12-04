
package com.arssekal.QueueLess.controller;

import com.arssekal.QueueLess.dto.EmployeeProfileResponse;
import com.arssekal.QueueLess.service.EmployeeProfileService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arssekal.QueueLess.service.EmployeeServiceQueryService;
import com.arssekal.QueueLess.dto.EmployeeServiceResponse;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeProfileService employeeProfileService;
    private final EmployeeServiceQueryService employeeServiceQueryService;

    
    public EmployeeController(
            EmployeeProfileService employeeProfileService,
            EmployeeServiceQueryService employeeServiceQueryService) {

        this.employeeProfileService = employeeProfileService;
        this.employeeServiceQueryService = employeeServiceQueryService;
    }


    @GetMapping("/me")
    public ResponseEntity<EmployeeProfileResponse> getCurrentEmployee(Authentication authentication) {

        return ResponseEntity.ok(
            employeeProfileService.getProfile(authentication.getName())
        );
    }

    @GetMapping("/me/services")
    public ResponseEntity<List<EmployeeServiceResponse>> getMyServices(Authentication authentication) {

        return ResponseEntity.ok(
            employeeServiceQueryService.getMyServices(
                authentication.getName()
            )
        );
    }

}
