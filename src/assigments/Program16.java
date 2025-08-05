/* 16.Write a program that prompts user for the mark (between 0-100 in int) of 3 students; computes the average (in double); and prints the result rounded to 2 decimal places. Your program needs to perform input validation. For examples,

Enter the mark (0-100) for student 1: 56
Enter the mark (0-100) for student 2: 101
Invalid input, try again...
Enter the mark (0-100) for student 2: -1
Invalid input, try again...
Enter the mark (0-100) for student 2: 99
Enter the mark (0-100) for student 3: 45
The average is: 66.67 */




package assigments;
import java.util.Scanner;
public class Program16 {
	public static void main(String []args)
	{
		Scanner sc = new Scanner(System.in);
		System.out.println("Enter size: ");
		int size=sc.nextInt();
		int marks[]=new int[size];
		int i=0;
		while(i<3) {
			System.out.println("Enter marks for student :"+(i+1)+": ");
			int mark=sc.nextInt();
			if(mark>0 && mark<=100)
			{
				marks[i]=mark;
				i++;
			}
			else {
				System.out.println("Invalid Input try again");
			}
		}
		double average=(marks[0]+marks[1]+marks[2])/3;
		System.out.println("Average:"+average);	
	}
}


/*
 * output:
 Enter size: 
3
Enter marks for student :1: 
33
Enter marks for student :2: 
43
Enter marks for student :3: 
87
Average:54.0

*/

