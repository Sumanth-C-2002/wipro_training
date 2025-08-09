package question1;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class MainApplication {
	public static void main(String[] args) {
		SpringApplication.run(MainApplication.class, args);
	}
		
	@Bean
	    CommandLineRunner run(ApplicationContext context) {
	        return args -> {
	            ClassKLM klm = context.getBean(ClassKLM.class);
	            klm.invokeDisplay();
	     };
	}
	
}
