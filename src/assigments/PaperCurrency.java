/* 27.Create an enum of the six types of paper currency. Loop through the values( ) and print each value. Write a switch statement for the enum.
 * For each case, output a description of that particular currency. */


package assigments;
public class PaperCurrency {
	public static void main(String[] args) {
        System.out.println("List of Paper Currencies:");
        for (Currency c : Currency.values()) {
            System.out.println(c);
        }
        System.out.println("\nCurrency Descriptions:");
        for (Currency c : Currency.values()) {
            switch (c) {
                case ONE_RUPEE:
                    System.out.println("ONE_RUPEE: The smallest denomination of paper currency.");
                    break;
                case TWO_RUPEES:
                    System.out.println("TWO_RUPEES: Rarely seen as a note nowadays.");
                    break;
                case FIVE_RUPEES:
                    System.out.println("FIVE_RUPEES: Commonly used for small transactions.");
                    break;
                case TEN_RUPEES:
                    System.out.println("TEN_RUPEES: Widely used and easily available.");
                    break;
                case TWENTY_RUPEES:
                    System.out.println("TWENTY_RUPEES: Slightly less common but useful.");
                    break;
                case FIFTY_RUPEES:
                    System.out.println("FIFTY_RUPEES: Used for medium-value transactions.");
                    break;
            }
        }
    }
}


/* List of Paper Currencies:
ONE_RUPEE
TWO_RUPEES
FIVE_RUPEES
TEN_RUPEES
TWENTY_RUPEES
FIFTY_RUPEES

Currency Descriptions:
ONE_RUPEE: The smallest denomination of paper currency.
TWO_RUPEES: Rarely seen as a note nowadays.
FIVE_RUPEES: Commonly used for small transactions.
TEN_RUPEES: Widely used and easily available.
TWENTY_RUPEES: Slightly less common but useful.
FIFTY_RUPEES: Used for medium-value transactions. */

