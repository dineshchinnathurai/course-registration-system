package com.example.Course.Registration.System.controller;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/courses")
public class CourseController {
    @Autowired
    private CourseService service;

    @PostMapping
    public Course addCourse(@RequestBody Course course){
        return service.saveCourse(course);
    }
    @GetMapping
    public List<Course> getCourses(){
        return service.getAllCourses();
    }

}
