package question1;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component
public class ClassKLM {

    @Autowired
    @Qualifier("ClassABC")  // You can switch to "classXYZ" if needed
    private InterfacePQR pqr;

    public void invokeDisplay() {
        pqr.display();
    }
}
