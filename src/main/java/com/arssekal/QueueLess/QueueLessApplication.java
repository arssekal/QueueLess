package com.arssekal.QueueLess;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing 
public class QueueLessApplication {

	public static void main(String[] args) {
		SpringApplication.run(QueueLessApplication.class, args);
	}

}
