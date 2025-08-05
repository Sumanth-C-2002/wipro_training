/* 24.Five Bikers Compete in a race such that they drive at a constant speed which may or may
not be the same as the other. To qualify the race, the speed of a racer must be more than the
average speed of all 5 racers. Take as input the speed of each racer and print back the speed
of qualifying racers. */


package assigments;
import java.util.Scanner;
public class Program24 {
	public static void main(String[] args) {
    	
        Scanner sc = new Scanner(System.in);
        System.out.println("Size of Array");
        int size=sc.nextInt();
        int[] speeds = new int[size];
        int total = 0;

        System.out.println("Enter speeds of 5 bikers:");
        for (int i = 0; i < size; i++) {
            System.out.print("Speed of biker " + (i + 1) + ": ");
            speeds[i] = sc.nextInt();
            total += speeds[i];
        }

        double average = total / 5.0;
        System.out.println("\nAverage speed: " + average);
        System.out.println("Qualifying racers (speed > average):");
        boolean found = false;
        for (int i = 0; i < size; i++) {
            if (speeds[i] > average) {
                System.out.println("Biker " + (i + 1) + " with speed " + speeds[i]);
                found = true;
            }
        }
        if (!found) {
            System.out.println("No biker qualified.");
        }  
    }
}


/*
* output:
* Size of Array
5
Enter speeds of 5 bikers:
Speed of biker 1: 87
Speed of biker 2: 43
Speed of biker 3: 92
Speed of biker 4: 49
Speed of biker 5: 74

Average speed: 69.0
Qualifying racers (speed > average):
Biker 1 with speed 87
Biker 3 with speed 92
Biker 5 with speed 74

*/
