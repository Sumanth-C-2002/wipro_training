package com.mainfile;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class DeliveryStatusService {

    private final RestTemplate restTemplate;
    private static final String DELIVERY_SERVICE_URL = "http://localhost:8081/delivery/status";

    public DeliveryStatusService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @CircuitBreaker(name = "deliveryService", fallbackMethod = "fallbackGetDeliveryStatus")
    public String getDeliveryStatus() {
        System.out.println("Calling external delivery service...");
        return restTemplate.getForObject(DELIVERY_SERVICE_URL, String.class);
    }

    public String fallbackGetDeliveryStatus(Throwable t) {
        System.out.println("External delivery service is down or timed out. Returning fallback response.");
        return "Delivery status not available. Please try again later. (Fallback)";
    }
}
