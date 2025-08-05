/* 47.Create a custom checked exception class InvalidSalaryException that extends Exception.
Create a class EmployeeService with the following methods:
validateSalary(double salary) → throws InvalidSalaryException if salary is < 0
processSalary(Employee emp) → calls validateSalary()
startProcess(Employee emp) → calls processSalary()

The main method should:
Create an Employee object with negative salary
Call startProcess()
Catch and handle InvalidSalaryException using try-catch in main() */

package assigments;
class InvalidSalaryException extends Exception {
    public InvalidSalaryException(String message) {
        super(message);
    }
}

class Employee13 {
    private String name;
    private double salary;
	public Employee13(String name, double salary) {
		super();
		this.name = name;
		this.salary = salary;
	}
	public String getName() {
        return name;
    }

    public double getSalary() {
        return salary;
    }
    
}

class EmployeeService {
    public void validateSalary(double salary) throws InvalidSalaryException {
        if (salary < 0) {
            throw new InvalidSalaryException("Salary cannot be negative: " + salary);
        }
    }

    public void processSalary(Employee13 emp) throws InvalidSalaryException {
        validateSalary(emp.getSalary());
        System.out.println("Processing salary for employee: " + emp.getName());
    }

    public void startProcess(Employee13 emp) throws InvalidSalaryException {
        processSalary(emp);
    }
}



public class Program47 {

	public static void main(String[] args) {
		Employee13 emp = new Employee13("Sumanth", 5000);

        EmployeeService service = new EmployeeService();

        try {
            service.startProcess(emp);
        } catch (InvalidSalaryException e) {
            System.out.println("Exception caught: " + e.getMessage());
        }
    }
		

	
}

/*
Exception caught: Salary cannot be negative: -5000.0

 */

/*
*Processing salary for employee: Sumanth
*/

