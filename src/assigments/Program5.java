/* 5.A company decided to give bonus of 10% to employee if his/her year of service is more than 6 years.
Ask user for their salary and year of service and print the net bonus amount. */


package assigments;
import java.util.Scanner;
public class Program5 {
	public static void main(String [] args)
	{
		Scanner sc = new Scanner(System.in);
		System.out.println("Enter The Salary:");
		double salary=sc.nextDouble();
		System.out.println("Enter The service ");
		int service=sc.nextInt();
		double bonusamount=salary*12+0.1;
		if(service>6) {
			System.out.println(bonusamount);
		}
		else {
			System.out.println(salary);
		}
	}
}

/*
 * output:
Enter The Salary:
65000
Enter The service 
7
780000.1
*/
