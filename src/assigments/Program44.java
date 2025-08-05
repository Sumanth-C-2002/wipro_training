/* 44. Custom Sorting with Comparator
Problem:
You are given a list of Employee objects with attributes: id, name, and salary.
Store them in a List<Employee>.
Sort by salary in descending order using Comparator.
Then sort by name alphabetically using a lambda expression. */



package assigments;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class Employee22 {
    private int id;
    private String name;
    private double salary;
    public Employee22(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public double getSalary() { return salary; }
    public void setSalary(double salary) { this.salary = salary; }

    @Override
    public String toString() {
        return "Employee [ID=" + id + ", Name=" + name + ", Salary=" + salary + "]";
    }
}

public class Program44 {
    public static void main(String[] args) {
        List<Employee22> employeeList = new ArrayList<>();

        // Adding Employees
        employeeList.add(new Employee22(1, "Sumanth", 55000));
        employeeList.add(new Employee22(2, "Sunny", 72000));
        employeeList.add(new Employee22(3, "Rohit", 65000));
        employeeList.add(new Employee22(4, "Kiran", 72000));

        employeeList.sort(new Comparator<Employee22>() {
            @Override
            public int compare(Employee22 o1, Employee22 o2) {
                return Double.compare(o2.getSalary(), o1.getSalary());
            }
        });

        System.out.println("Employees sorted by salary (descending):");
        for (Employee22 e : employeeList) {
            System.out.println(e);
        }

        employeeList.sort((e1, e2) -> e1.getName().compareToIgnoreCase(e2.getName()));

        System.out.println("\nEmployees sorted by name (alphabetically):");
        for (Employee22 e : employeeList) {
            System.out.println(e);
        }
    }
}

/*
 * Employees sorted by salary (descending):
Employee [ID=2, Name=Sunny, Salary=72000.0]
Employee [ID=4, Name=Kiran, Salary=72000.0]
Employee [ID=3, Name=Rohit, Salary=65000.0]
Employee [ID=1, Name=Sumanth, Salary=55000.0]

Employees sorted by name (alphabetically):
Employee [ID=4, Name=Kiran, Salary=72000.0]
Employee [ID=3, Name=Rohit, Salary=65000.0]
Employee [ID=1, Name=Sumanth, Salary=55000.0]
Employee [ID=2, Name=Sunny, Salary=72000.0]

*/
