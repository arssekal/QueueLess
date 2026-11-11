package com.arssekal.QueueLess.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.arssekal.QueueLess.entity.Institution;
import com.arssekal.QueueLess.entity.Queue;
import com.arssekal.QueueLess.entity.Service;
import com.arssekal.QueueLess.repository.InstitutionRepository;
import com.arssekal.QueueLess.repository.QueueRepository;
import com.arssekal.QueueLess.repository.ServiceRepository;

@Component 
public class DataLoader implements CommandLineRunner {
    private final InstitutionRepository institutionRepository;
    private final ServiceRepository serviceRepository;
    private final QueueRepository queueRepository;

    public DataLoader(InstitutionRepository institutionRepository, 
        ServiceRepository serviceRepository, 
        QueueRepository queueRepository) 
    {
        this.institutionRepository = institutionRepository;
        this.serviceRepository = serviceRepository;
        this.queueRepository = queueRepository;
    }

    @Override 
    public void run(String... args) throws Exception {
        if (institutionRepository.count() > 0) {
                return;
        }
        System.out.println("Loading sample data...");
        
        Institution institution = Institution.builder()
                .name("Sample Institution")
                .city("Sample City")
                .build();
        institutionRepository.save(institution);

        Service service = Service.builder()
                .name("Sample Service")
                .description("This is a sample service.")
                .institution(institution)
                .build();

        serviceRepository.save(service);

        Queue queue = Queue.builder()
                .service(service)
                .build();

        queueRepository.save(queue); 

        System.out.println("Sample data loaded successfully.");
    }

}
