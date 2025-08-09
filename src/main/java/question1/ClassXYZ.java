package question1;
import org.springframework.stereotype.Component;

@Component("ClassXYZ")
public class ClassXYZ implements InterfacePQR{

	@Override
	public void display() {
		System.out.println("Hi... I am ClassXYZ");	
	}

}
