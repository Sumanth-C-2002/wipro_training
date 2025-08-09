package com.producerfiles;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/restaurants")
public class RestaurantController
{
	
	@GetMapping
    public List<Restaurant> getRestaurants() {
        return List.of(
            new Restaurant(1, "Food Plaza", "Hyderabad"),
            new Restaurant(2, "Biryani House", "Chennai")
        );
    }
}
