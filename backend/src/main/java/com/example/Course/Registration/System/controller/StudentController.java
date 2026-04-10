package com.example.Course.Registration.System.controller;

import com.example.Course.Registration.System.model.Student;
import com.example.Course.Registration.System.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService service;

    //    Optional Improvement (Modern Spring Style)
    //    Instead of @Autowired, you can use constructor injection:
    //    private final StudentService service;
    //    public StudentController(StudentService service) {
    //        this.service = service;
    //    }

    @PostMapping
    public Student registerStudent(@RequestBody Student student){
        return service.registerStudent(student);
    }

    @GetMapping
    public List<Student> getStudents(){
        return service.getAllStudents();
    }

}
