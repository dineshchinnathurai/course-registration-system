package com.example.Course.Registration.System.service;

import com.example.Course.Registration.System.model.Course;
import com.example.Course.Registration.System.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.Course.Registration.System.repository.CourseRepository;

import java.util.List;

@Service
public class CourseService {
    @Autowired
    private CourseRepository repository;
    public Course saveCourse(Course course){
        return repository.save(course);
    }
    public List<Course> getAllCourses(){
        return repository.findAll();
    }


}
