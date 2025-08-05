/* 45.Create a class Student with fields: id, name, department.
Group the students by department using Map<String, List<Student>>.
Print all departments with their student names.
Bonus: Use Java 8 Stream and Collectors.groupingBy() */



package assigments;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
class Student1 {
    private int id;
    private String name;
    private String department;

    public Student1(int id, String name, String department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDepartment() {
        return department;
    }

    @Override
    public String toString() {
        return name;
    }
}

public class Program45 {

	public static void main(String[] args) {
        List<Student1> s = new ArrayList<>();

        s.add(new Student1(1, "Sumanth", "CSE"));
        s.add(new Student1(2, "Saii", "ECE"));
        s.add(new Student1(3, "Abhi", "CSE"));
        s.add(new Student1(4, "Sunny", "IT"));
        s.add(new Student1(5, "Bharath", "ECE"));
        s.add(new Student1(6, "Yash", "CSE"));
        
        Map<String, List<Student1>> groupedByDept = s.stream()
                .collect(Collectors.groupingBy(Student1::getDepartment));
        for (Map.Entry<String, List<Student1>> entry : groupedByDept.entrySet()) {
            System.out.println("Department: " + entry.getKey());
            System.out.println("Students: ");
            for (Student1 s1 : entry.getValue()) {
                System.out.println(" - " + s1.getName());
            }
            System.out.println();
        }
        
	}
}



/*
Department: CSE
Students: 
 - Sumanth
 - Abhi
 - Yash

Department: ECE
Students: 
 - Saii
 - Bharath

Department: IT
Students: 
 - Sunny



*/