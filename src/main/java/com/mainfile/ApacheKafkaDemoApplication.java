package com.mainfile;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
/*
 * Simple analogy:
Kafka = Post office that handles letters (messages)

Zookeeper = The post office manager that keeps track of which desk handles which mail, who's working, and organizes 
everything behind the scenes
 
 Think of a Restaurant:
Kafka = The Waiter::
	--Takes orders from customers (producers).
	--Delivers those orders to the kitchen (Kafka topic).
	--Brings back the food to customers (consumers).
	--Handles lots of orders efficiently.

Zookeeper = The Restaurant Manager::
	--Keeps track of which waiter is working which table (manages coordination).
	--Makes sure orders don’t get lost or mixed up (manages order coordination).
	--Organizes staff and resources so everything runs smoothly.

Summary:
Kafka (Waiter) handles the flow of information (orders/food).
Zookeeper (Manager) handles the coordination and organization behind the scenes.
 
 */
//START THE ZOOKEEPER SERVER
//START THE KAFKA MAILBOX

//http://localhost:8067/send?message="Hello Kafka Happy Learning"

@SpringBootApplication(scanBasePackages = "com")
public class ApacheKafkaDemoApplication {
	  public static void main(String[] args) {
	        SpringApplication.run(ApacheKafkaDemoApplication.class, args);
	  }
}
	  
