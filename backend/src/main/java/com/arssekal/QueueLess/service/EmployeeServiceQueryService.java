
package com.arssekal.QueueLess.service;

import java.util.List;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.arssekal.QueueLess.dto.EmployeeServiceResponse;
import com.arssekal.QueueLess.entity.Employee;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.repository.EmployeeRepository;
import com.arssekal.QueueLess.repository.ServiceRepository;

@Service
public class EmployeeServiceQueryService {

    private final EmployeeRepository employeeRepository;
    private final ServiceRepository serviceRepository;

    public EmployeeServiceQueryService(
            EmployeeRepository employeeRepository,
            ServiceRepository serviceRepository) {

        this.employeeRepository = employeeRepository;
        this.serviceRepository = serviceRepository;
    }

    @Transactional(readOnly = true)
    public List<EmployeeServiceResponse> getMyServices(String email) {

        Employee employee = employeeRepository.findByEmail(email)
            .orElseThrow(() ->
                new UsernameNotFoundException("Employee not found")
            );

        Long institutionId = employee.getInstitution().getId();

        return serviceRepository
            .findByInstitution_IdOrderByNameAsc(institutionId)
            .stream()
            .map(service -> {
                Queue queue = service.getQueue();

                return new EmployeeServiceResponse(
                    service.getId(),
                    service.getName(),
                    service.getDescription(),
                    queue != null ? queue.getId() : null,
                    queue != null ? queue.getStatus() : null
                );
            })
            .toList();
    }
}