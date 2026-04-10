package com.example.Course.Registration.System.service;

import com.example.Course.Registration.System.model.Student;
import com.example.Course.Registration.System.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    @Autowired
    private StudentRepository repository;



    public Student registerStudent(Student student){
        return repository.save(student);

    }
    public List<Student> getAllStudents(){
        return repository.findAll();
    }
}
