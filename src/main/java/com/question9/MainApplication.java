package com.question9;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class MainApplication {
    public static void main(String[] args) {
        ApplicationContext context = new ClassPathXmlApplicationContext("applicationContext.xml");
        Purchase purchase = (Purchase) context.getBean("purchase");
        purchase.displayPurchaseDetails();
    }
}