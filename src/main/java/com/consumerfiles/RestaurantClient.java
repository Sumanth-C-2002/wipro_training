package com.consumerfiles;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(name = "ProducerServiceAssignment")

public interface RestaurantClient {

	@GetMapping("/restaurants")
    List<Restaurant> getRestaurants();
	
}
