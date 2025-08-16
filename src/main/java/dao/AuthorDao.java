package dao;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;
import pojos.Author;

import java.util.List;

public class AuthorDao {

    private SessionFactory factory;

    public AuthorDao() {
        factory = new Configuration().configure().buildSessionFactory();
    }

    
    public void addAuthor(Author author) {
        Transaction tx = null;
        try (Session session = factory.openSession()) {
            tx = session.beginTransaction();
            session.persist(author);
            tx.commit();
            System.out.println("Author saved successfully!");
        } catch (Exception e) {
            if (tx != null) tx.rollback();
            e.printStackTrace();
        }
    }


    public List<Author> getAllAuthors() {
        try (Session session = factory.openSession()) {
            return session.createQuery("from Author", Author.class).list();
        }
    }

    
    public void deleteAuthor(int id) {
        Transaction tx = null;
        try (Session session = factory.openSession()) {
            tx = session.beginTransaction();
            Author author = session.get(Author.class, id);
            if (author != null) {
                session.delete(author);
                System.out.println("Author deleted successfully!");
            } else {
                System.out.println("Author not found!");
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

