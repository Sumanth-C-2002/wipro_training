/* 26.Given integer array, remove the duplicate elements and print sum of even numbers in the array.
input 1={2,3,54,1,6,7,7} */

	

package assigments;
import java.util.LinkedHashSet;
import java.util.Set;
public class Program26 {
	public static void main(String[] args) {
		int arr[]= {2,3,54,1,6,7,7};
		Set<Integer> s = new LinkedHashSet<>();
		for (int num : arr) {
           s.add(num);
        }
		int evensum=0;
		for (int n : s) {
			System.out.print(n + " ");
			System.out.println();
            if (n % 2 == 0) {
                evensum += n;
            }
		}
		System.out.println("Even Sum:"+evensum);
	}
}


/* 
 * output:
2 
3 
54 
1 
6 
7 
Even Sum:62

 * 
 */
