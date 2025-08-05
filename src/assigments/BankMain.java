/* 19.The following are the superclass Bank and its subclasses Saving and Current
Super class : Bank
public class Bank 
{
String accNo;  //customer account number with Bank
String custName; //customer name
int custGender;  //customer gender 1 = Male, 2 =Female
String custJob;  //customer job positions
double curBal;  //customer balance in the bank account
public String toString();
public abstract double calcBalance();
}

Subclass : Saving
public class Saving 
{
double savRate;  //percent interest rate per year
}

Subclass : Current
public class Current
{
boolean fixedDep;  //whether the customer keeps the fixed// deposit with the bank of not
double curRate;  //percent interest rate per year
}

The  above  classes  show  that  Bank  can  have  two  different  types  of  account  which  are Saving  and  Current  account.
  The  balance amount  in the  bank for  each account  is basedon the following calculation :

Saving :Balance =  current balance + (savRate * current balance)
Current :Balance = current balance + (curRate * current balance)

If the customer has a fixed deposit with the bank, then the bank will charge RM150for the service fee.  
The amount will be deducted automatically yearly.

a)  Write a method of calcBalance() for both subclasses.
b)  Search  a  customer  based  on  the  account  number  entered  then  display  detailinformation  of  him/her.  If  the  customer  account  number  is  not  found,  display  anappropriate message.
c)  Count how many customers that have the current account with the bank and the totalbalance. */



package assigments;
import java.util.Scanner;
public class BankMain 
{
	public static void main(String[]args)
	{
		Scanner sc = new Scanner(System.in);
        Bank[] b = new Bank[5];
        
        b[0] = new Savings("B101", "Sumanth", 2, "Engineer", 5000, 0.04);
        b[1] = new Current("A202", "Sai", 1, "Doctor", 7000, true, 0.05);
        b[2] = new Current("A203", "Sunny", 2, "Teacher", 6000, false, 0.04);
        b[3] = new Savings("B102", "Vignesh", 1, "Accountant", 8000, 0.03);
        b[4] = new Current("A204", "Abhi", 2, "Manager", 9000, true, 0.035);
        
        
        System.out.print("Enter account number : ");
        String searchAcc = sc.nextLine();
        boolean found = false;
        
        for (Bank bb : b) {
            if (bb.accNo.equalsIgnoreCase(searchAcc)) {
                found = true;
                System.out.println("\nCustomer Details:");
                System.out.println(bb.toString());
                System.out.println("Final Balance: RM " + String.format("%.2f", bb.calcBalance()));
                break;
            }
        }
        
        if (!found) {
            System.out.println("Customer with account number " + searchAcc + " not found.");
        }

        // (c) Count current account holders and total balance
        int currentCount = 0;
        double totalCurBalance = 0;
        
        for (Bank bb : b) {
            if (bb instanceof Current) {
                currentCount++;
                totalCurBalance += bb.calcBalance();
            }
        }

        System.out.println("\nTotal Current Account Holders: " + currentCount);
        System.out.println("Total Balance in Current Accounts: RM " + String.format("%.2f", totalCurBalance));

        
	}

}


/*output:
 * 
 * Enter account number : B101

Customer Details:
Account No: B101
Name: Sumanth
Gender: Female
Job: Engineer
Current Balance: RM 5000.00
Final Balance: RM 5000.00

Total Current Account Holders: 3
Total Balance in Current Accounts: RM 22605.00
 */