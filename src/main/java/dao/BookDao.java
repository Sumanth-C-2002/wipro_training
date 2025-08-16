package dao;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;
import pojos.Book;

import java.util.List;

public class BookDao {

    private SessionFactory factory;

    public BookDao() {
        factory = new Configuration().configure().buildSessionFactory();
    }

   
    public void addBook(Book book) {
        Transaction tx = null;
        try (Session session = factory.openSession()) {
            tx = session.beginTransaction();
            session.persist(book);   // cascading will save authors too
            tx.commit();
            System.out.println("✅ Book saved successfully!");
        } catch (Exception e) {
            if (tx != null) tx.rollback();
            e.printStackTrace();
        }
    }

   
    public List<Book> getAllBooks() {
        try (Session session = factory.openSession()) {
            return session.createQuery("from Book", Book.class).list();
        }
    }

    
    public void deleteBook(int id) {
        Transaction tx = null;
        try (Session session = factory.openSession()) {
            tx = session.beginTransaction();
            Book book = session.get(Book.class, id);
            if (book != null) {
                session.delete(book);
                System.out.println("✅ Book deleted successfully!");
            } else {
                System.out.println("⚠️ Book not found!");
            }
            tx.commit();
        } catch (Exception e) {
            if (tx != null) tx.rollback();
            e.printStackTrace();
        }
    }

    public void close() {
        factory.close();
    }
}
