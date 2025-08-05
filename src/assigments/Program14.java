/* 14.Create a class called shape with the following methods
1. area
2. perimeter

  Overload the area and perimeter method to calculate for both square and rectangle.
  Create a main class and invoke the area method to calculate the area of the square and 
rectangle. Also invoke the perimeter method to calculate the perimeter of the square 
and rectangle. */


package assigments;
class Shape
{
	int area (int a)
	{
		return a*a;
	}
	int area(int length,int width)
	{
		return length*width;
		
	}
	
	int perimeter(int b) {
		return 4*b;
	}
	int perimeter(int length,int width)
	{
		return 2*(length+width);
	}
}



public class Program14 {
	public static void main(String[] args) 
	{
		Shape s = new Shape();
		System.out.println("Area Of Square:"+s.area(6));
		System.out.println("Area of Rectangle:"+s.area(10, 20));
		System.out.println("Perimeter of Square:"+s.perimeter(6));
		System.out.println("Perimeter of Rectangle:"+s.perimeter(4, 6));
	}
}



/*
 * output:
 * 
 * Area Of Square:36
Area of Rectangle:200
Perimeter of Square:24
Perimeter of Rectangle:20
*/
