/* 21.Write a Java program to create an abstract class Person with abstract methods eat() and exercise().
 * Create subclasses Athlete and LazyPerson that extend the Person class and implement the respective methods to describe how each person eats and exercises. */
 

package assigments;
public abstract class Person 
{
	public abstract void eat();
	public abstract void exercise();
}
class Athlete extends Person
{
	@Override
	public void eat() {
		// TODO Auto-generated method stub
		System.out.println("Athelete Eats Healthy Food like Protein Powder and syrups");
		
	}
	@Override
	public void exercise() {
		// TODO Auto-generated method stub
		System.out.println("Athlete Do exercise Every Day To be fit for Running champions");		
	}	
}

class LazyPerson extends Person
{
	@Override
	public void eat() {
		// TODO Auto-generated method stub
		System.out.println("Lazy Person eats Junk Food order on online ");	
	}
	@Override
	public void exercise() {
		// TODO Auto-generated method stub
		System.out.println("Lazy Person Does not do Exercise");
	}	
}
