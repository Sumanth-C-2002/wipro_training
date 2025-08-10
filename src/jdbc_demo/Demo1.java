package jdbc_demo;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;


public class Demo1 {

	public static void main(String[] args) 
	{
		Connection con = null;
        Statement st = null;
        ResultSet rs = null;

        try {
            con = DriverManager.getConnection("jdbc:mysql://localhost:3306/training", "root", "root");

            st = con.createStatement();

            rs = st.executeQuery("SELECT * FROM students");

            while (rs.next()) {
                int id = rs.getInt("id");
                String name = rs.getString(2);
                int age=rs.getInt("age");
                String course=rs.getString(4);
                double marks=rs.getDouble(5);
                

                System.out.println(id + " " + name + " " +age + " " + course+" "+marks);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            try {
                if (rs != null) 
                	rs.close();
            } 
            catch (Exception e) {
                System.out.println("Error closing ResultSet: " + e);
            }
            try {
                if (st != null) 
                	st.close();
            } 
            catch (Exception e) {
                System.out.println("Error closing Statement: " + e);
            }
            try {
                if (con != null) 
                	con.close();
            } 
            catch (Exception e) {
                System.out.println("Error closing Connection: " + e);
            }
        }
    }

}


/*
 * 	1 Sumanth 22 EEE 87.0
	2 Sai 21 CSE 91.0
	3 Vinay 23 CSSE 76.0
	4 Akash 22 ECE 85.0

*/
