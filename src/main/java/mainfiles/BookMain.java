package mainfiles;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;
import pojos.Author;
import pojos.Book;

import java.util.*;

public class BookMain {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SessionFactory factory = new Configuration().configure().buildSessionFactory();
        Session session;
        Transaction tx;

        while (true) {
            System.out.println("\n1. Add Book with Authors");
            System.out.println("2. View All Books with Authors");
            System.out.println("3. Delete Book");
            System.out.println("0. Exit");
            System.out.print("Choice: ");
            int choice = sc.nextInt();

            switch (choice) {
            case 1:
                sc.nextLine();
                System.out.print("Enter Book Title: ");
                String title = sc.nextLine();
                Book book = new Book(title);

                System.out.print("Enter number of authors: ");
                int n = sc.nextInt();
                sc.nextLine();

                for (int i = 0; i < n; i++) {
                    System.out.print("Enter author name: ");
                    String name = sc.nextLine();
                    Author author = new Author(name);
                    book.getAuthors().add(author);  // Only maintain one side
                    // Do NOT set author.getBooks().add(book);
                }

                session = factory.openSession();
                tx = session.beginTransaction();
                session.persist(book);  // Use persist to allow cascading to work
                tx.commit();
                session.close();
                System.out.println("Book and authors added.");
                break;

                case 2:
                    session = factory.openSession();
                    List<Book> books = session.createQuery("from Book", Book.class).list();
                    for (Book b : books) {
                        System.out.println("Book: " + b.getTitle());
                        for (Author a : b.getAuthors()) {
                            System.out.println(" - Author: " + a.getName());
                        }
                    }
                    session.close();
                    break;

                case 3:
                    System.out.print("Enter Book ID to delete: ");
                    int bookId = sc.nextInt();
                    session = factory.openSession();
                    tx = session.beginTransaction();
                    Book b = session.get(Book.class, bookId);
                    if (b != null) {
                        session.delete(b);
                        tx.commit();
                        System.out.println("Book deleted.");
                    } else {
                        System.out.println("Book not found.");
                        tx.rollback();
                    }
                    session.close();
                    break;

                case 0:
                    factory.close();
                    System.out.println("Exiting...");
                    sc.close();
                    return;

                default:
                    System.out.println("Invalid choice.");
            }
        }
    }
}


