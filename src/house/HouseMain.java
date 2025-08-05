/* 23.Create a Package called house. Create 2 classes namely Hall and Kitchen.

1.  In the Hall class print the message “This is the first room while entering the house” without using the class name System explicitly in the println statement.
2. In the Kitchen class create an array called appliances and initialize with values and print the same. 
3. After printing copy that array into a different array. */

package house;
public class HouseMain 
{
	public static void main(String[] args) {
		Hall h = new Hall();
		Kitchen k = new Kitchen();		
		h.display();
		System.out.println("**************");
		k.showAppliances();
	}
}



/*
 * output:
 * This is the first room while entering the house
**************
Kitchen Appliances:
Stove
Oven
Microwave
Toaster

Copied Appliances Array:
Stove
Oven
Microwave
Toaster
*/
