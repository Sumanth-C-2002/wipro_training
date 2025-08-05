/* 49.Create a class Employee with optional fields for email and department. Use Optional to:
Safely access employee details.
Provide default values when data is absent.
Throw custom exceptions if required fields are missing. */



package assigments;
import java.util.Optional;
class Employee123 {
    private String name;
    private double salary;
    private Optional<String> email;
    private Optional<String> department;
    public Employee123(String name, double salary, Optional<String> email, Optional<String> department) {
        this.name = name;
        this.salary = salary;
        this.email = email;
        this.department = department;
    }
    public String getName() {
        return name;
    }
    public double getSalary() {
        return salary;
    }
    public Optional<String> getEmail() {
        return email;
    }

    public Optional<String> getDepartment() {
        return department;
    }
}

class MissingFieldException extends RuntimeException {
    public MissingFieldException(String message) {
        super(message);
    }
}


public class Program49 {
	public static void main(String[] args) {
		Employee123 emp1 = new Employee123(
                "Sumanth",
                50000,
                Optional.of("sumanth@gmail.com"),
                Optional.of("Engineering")
        );

        Employee123 emp2 = new Employee123(
                "sunny",
                60000,
                Optional.empty(),
                Optional.empty()
        );

        System.out.println("Employee 1:");
        displayEmployee(emp1);
        
        System.out.println("\nEmployee 2:");
        displayEmployee(emp2);
    }

    public static void displayEmployee(Employee123 emp) {
        System.out.println("Name: " + emp.getName());
        System.out.println("Salary: " + emp.getSalary());

        String email = emp.getEmail().orElse("Email not provided");
        System.out.println("Email: " + email);

        String department = emp.getDepartment()
                .orElseThrow(() -> new MissingFieldException("Department is required!"));
        System.out.println("Department: " + department);

	}

}

/*
 * 
Employee 1:
Name: Sumanth
Salary: 50000.0
Email: sumanth@gmail.com
Department: Engineering

Employee 2:
Name: sunny
Salary: 60000.0
Email: Email not provided
Exception in thread "main" assigments.MissingFieldException: Department is required!
	at assigments.Program49.lambda$0(Program49.java:74)
	at java.base/java.util.Optional.orElseThrow(Optional.java:403)
	at assigments.Program49.displayEmployee(Program49.java:74)
	at assigments.Program49.main(Program49.java:63)

*/
