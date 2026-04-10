package com.example.Course.Registration.System.repository;
import com.example.Course.Registration.System.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student,Integer>{
}
