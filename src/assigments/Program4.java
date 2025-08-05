/*4.Take name, roll number and field of interest from user and print in the format below :
Hey, my name is xyz and my roll number is xyz. My field of interest are xyz. */


package assigments;
import java.util.Scanner;
public class Program4 {
	public static void main(String []args) 
	{
		Scanner sc = new Scanner(System.in);
		System.out.println("Enter The Name :");
		String s=sc.nextLine();
		System.out.println("Enter The Roll no: ");
		int roll=sc.nextInt();
		System.out.println("Enter The Field of Interest :");
		String field=sc.next();
		System.out.println("Hey, my name is "+s+" and my roll number is "+roll+". My field of interest are "+field);
		
	}
}

/*
 * output:
Enter The Name :
Chinthamanu Sumanth
Enter The Roll no: 
20121
Enter The Field of Interest :
Java 
Hey, my name is Chinthamanu Sumanth and my roll number is 20121. My field of interest are Java

*/