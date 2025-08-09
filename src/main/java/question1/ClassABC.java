package question1;
import org.springframework.stereotype.Component;

@Component("ClassABC")
public class ClassABC implements InterfacePQR{
	 @Override
	 public void display() {
	        System.out.println("Hello from ClassABC");
	  }
}
