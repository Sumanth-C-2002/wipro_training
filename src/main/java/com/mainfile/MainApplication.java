package com.mainfile;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication
public class MainApplication {

    public static void main(String[] args) {
        SpringApplication.run(MainApplication.class, args);
        System.out.println("Application started. To test the circuit breaker, open the following URL in your browser or Postman:");
        System.out.println("http://localhost:8081/api/status");
    }

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}