package com.question6;

import java.sql.ResultSet;
import java.sql.SQLException;
import org.springframework.jdbc.core.RowMapper;

public class PersonRowMapper implements RowMapper<Person> {
    @Override
    public Person mapRow(ResultSet rs, int rowNum) throws SQLException {
        return new Person(
            rs.getInt("id"),
            rs.getString("firstName"),
            rs.getString("lastName"),
            rs.getInt("age")
        );
    }
}