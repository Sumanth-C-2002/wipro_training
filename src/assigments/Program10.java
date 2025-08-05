/* 10. Consider user has N eggs. Then display the no of eggs in gross (144 eggs make one gross) and 
no of eggs in dozen (12 eggs make one dozen) and the no of eggs that is left out remaining. 
The total no of eggs can be got as input through command line. The program should display
how many gross, how many dozen, and how many left over eggs the user has.

Solution Guidance (if applicable): For example, if the input is 1342 eggs, then the program should respond with 
        Your number of eggs is 9 gross, 3 dozen, and 10 */


package assigments;
public class Program10 {
	public static void main(String []args)
	{
		System.out.println("Command  Line Length:: "+args.length);
		if(args.length==0)
		{
			System.out.println("No Inputs passed!");
			
		}
		else {
			for(int i=0;i<args.length;i++)
			{
				int total=Integer.parseInt(args[i]);
				
			int gross=total/144;
			int remainingaftergross=total%144;
			int dozen=remainingaftergross/12;
			int leftovereggs= remainingaftergross%12;
			
			
				System.out.println("Gross: "+gross+", Dozen: "+dozen+",Remaining eggs: "+leftovereggs);
			}
		}
	}
}



/*output:
 * Command  Line Length:: 1
Gross: 9, Dozen: 3,Remaining eggs: 10
 * 
 * 
 */

