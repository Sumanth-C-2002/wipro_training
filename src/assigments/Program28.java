/* 28 Write the following methods that return a lambda expression performing a specified action:
PerformOperation isOdd(): The lambda expression must return true  if a number is odd or false  if it is even.
PerformOperation isPrime(): The lambda expression must return  true if a number is prime or false  if it is composite.
PerformOperation isPalindrome(): The lambda expression must return true   if a number is a palindrome or false  if it is not. */


package assigments;
public class Program28 {
	 interface SampleWithLambda {
		boolean sam1(int a);
	}
	public static SampleWithLambda isOdd() {
       return (int a) -> a % 2 != 0;
	}
   public static SampleWithLambda isPrime() {
       return (int a) -> {
           if (a <= 1) return false;
           for (int i = 2; i <= Math.sqrt(a); i++) {
               if (a % i == 0)
                   return false;
           }
           return true;
       };
   }
   public static SampleWithLambda isPalindrome() {
       return (int a) -> {
           String str = Integer.toString(a);
           String reversed = new StringBuilder(str).reverse().toString();
           return str.equals(reversed);
       };
   }
   public static void main(String[] args) 
	{
		SampleWithLambda op1 = isOdd();
	        SampleWithLambda op2 = isPrime();
	        SampleWithLambda op3 = isPalindrome();

	        int num1 = 11, num2 = 18, num3 = 121;

	        System.out.println("Is " + num1 + " odd? " + op1.sam1(num1));
	        System.out.println("Is " + num1 + " prime? " + op2.sam1(num1));
	        System.out.println("Is " + num3 + " palindrome? " + op3.sam1(num3));
	        System.out.println("Is " + num2 + " palindrome? " + op3.sam1(num2));
	}
}



/*output:
* Is 11 odd? true
Is 11 prime? true
Is 121 palindrome? true
Is 18 palindrome? false
*/

