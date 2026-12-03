
package com.arssekal.QueueLess.service;

import com.arssekal.QueueLess.dto.EmployeeProfileResponse;
import com.arssekal.QueueLess.entity.Employee;
import com.arssekal.QueueLess.repository.EmployeeRepository;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EmployeeProfileService {

    private final EmployeeRepository employeeRepository;

    public EmployeeProfileService(
            EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Transactional(readOnly = true)
    public EmployeeProfileResponse getProfile(String email) {

        Employee employee = employeeRepository.findByEmail(email)
            .orElseThrow(() ->
                new UsernameNotFoundException("Employee not found")
            );

        return new EmployeeProfileResponse(
            employee.getId(),
            employee.getFullName(),
            employee.getEmail(),
            employee.getInstitution().getId(),
            employee.getInstitution().getName()
        );
    }
}
