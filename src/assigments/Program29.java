/* 29.Read the Register Number and Mobile Number of a student. If the Register Number does not contain exactly 9 characters or if the Mobile Number does not contain exactly 10 characters, throw an IllegalArgumentException.
If the Mobile Number contains any character other than a digit, raise a NumberFormatException. If the Register Number contains any character other than digits and alphabets, throw a NoSuchElementException. If they are valid, 
print the message ‘valid’ else ‘invalid’ */


package assigments;
import java.util.NoSuchElementException;
import java.util.Scanner;
public class Program29 {
	public static void main(String[] args) throws NumberFormatException {
		Scanner sc = new Scanner(System.in);
	    try {
	        System.out.print("Enter Register Number: ");
	        String regNo = sc.nextLine();
	        
	        System.out.print("Enter Mobile Number: ");
	        String mobile = sc.nextLine();

	        if (regNo.length() != 9 || mobile.length() != 10) {
	            throw new IllegalArgumentException("Invalid length");
	        }

	        if (!mobile.matches("\\d+")) {
	            throw new NumberFormatException("Mobile number must be digits only");
	        }

	        if (!regNo.matches("[a-zA-Z0-9]+")) {
	            throw new NoSuchElementException("Register number contains invalid characters");
	        }

	        System.out.println("valid");

	    } catch (IllegalArgumentException | NoSuchElementException e) {
	        System.out.println("invalid");
	    }
	}

	
	
	/*
	 * output:
	 * Enter Register Number: RFGTSC123
	Enter Mobile Number: 903089726
	invalid
	*
	*
	*Enter Register Number: EFRCT2345
	Enter Mobile Number: 9030897266
	valid

	*/

}
