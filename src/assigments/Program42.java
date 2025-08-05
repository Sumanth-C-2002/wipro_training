/* 42.(Rethrowing Exceptions) Write a program that illustrates rethrowing an exception. 
Define methods someMethod and someMethod2. Method someMethod2 should initially 
throw an exception. Method someMethod should call someMethod2, catch the exception 
and rethrow it. Call someMethod from method main, and catch the rethrown exception. 
Print the stack trace of this exception. */


package assigments;
public class Program42 {
    public static void someMethod2() throws Exception {
        System.out.println("Inside someMethod2: about to throw Exception");
        throw new Exception("Exception thrown from someMethod2");
    }
    public static void someMethod() throws Exception {
        try {
            someMethod2();
        } catch (Exception e) {
            System.out.println("Inside someMethod: caught exception, rethrowing it");
            throw e;  
        }
    }

    public static void main(String[] args) {
        try {
            someMethod();
        } catch (Exception e) {
            System.out.println("Inside main: caught rethrown exception");
            e.printStackTrace();  
        }
    }
}



/*
Inside someMethod2: about to throw Exception
Inside someMethod: caught exception, rethrowing it
Inside main: caught rethrown exception
java.lang.Exception: Exception thrown from someMethod2
	at assigments.Program42.someMethod2(Program42.java:12)
	at assigments.Program42.someMethod(Program42.java:16)
	at assigments.Program42.main(Program42.java:25)
*/
