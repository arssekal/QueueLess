
package com.arssekal.QueueLess.config;

import com.arssekal.QueueLess.entity.Employee;
import com.arssekal.QueueLess.entity.Institution;
import com.arssekal.QueueLess.repository.EmployeeRepository;
import com.arssekal.QueueLess.repository.InstitutionRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@Profile("dev")
@ConditionalOnProperty(
    name = "queueless.dev.seed-employee",
    havingValue = "true"
)
// This seeder only runs when the dev profile is active and the seeding property is enabled.
public class DevEmployeeSeeder implements ApplicationRunner {

    private final EmployeeRepository employeeRepository;
    private final InstitutionRepository institutionRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${QUEUELESS_DEV_EMPLOYEE_EMAIL:}")
    private String email;

    @Value("${QUEUELESS_DEV_EMPLOYEE_PASSWORD:}")
    private String password;

    @Value("${QUEUELESS_DEV_EMPLOYEE_INSTITUTION_ID:}")
    private String institutionId;

    public DevEmployeeSeeder(
            EmployeeRepository employeeRepository,
            InstitutionRepository institutionRepository,
            PasswordEncoder passwordEncoder) {

        this.employeeRepository = employeeRepository;
        this.institutionRepository = institutionRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (email.isBlank()
                || password.isBlank()
                || institutionId.isBlank()) {
            throw new IllegalStateException(
                "Development employee configuration is missing."
            );
        }

        if (employeeRepository.existsByEmail(email)) {
            System.out.println("Development employee already exists.");
            return;
        }

        Institution institution = institutionRepository
                .findById(Long.parseLong(institutionId))
                .orElseThrow(() -> new IllegalStateException(
                    "Configured institution does not exist."
                ));

        Employee employee = Employee.builder()
                .fullName("Development Employee")
                .email(email)
                .passwordHash(passwordEncoder.encode(password))
                .institution(institution)
                .build();

        employeeRepository.save(employee);

        System.out.println("Development employee created.");
    }
}
