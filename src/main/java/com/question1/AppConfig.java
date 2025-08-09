package com.question1;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

@Configuration
@ComponentScan(basePackages = "com.question1")
@PropertySource("classpath:question1.properties")
public class AppConfig {
}