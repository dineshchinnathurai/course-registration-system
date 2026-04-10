import { useState } from "react";
import axios from "axios";
import "./RegisterAvailableCourses.css";

function RegisterAvailableCourse() {

    const [course_name, setCourseName] = useState("");
    const [instructor, setInstructor] = useState("");
    const [duration, setDuration] = useState("");

    const handleSubmit = () => {

        if (course_name === "" || instructor === "" || duration === "") {
            alert("Please fill all fields");
            return;
        }

        axios.post("http://localhost:8080/courses", {
            course_name:course_name,
            instructor:instructor,
            duration:duration
        })
        .then(() => {
            alert("Course Added Successfully");

            setCourseName("");
            setInstructor("");
            setDuration("");
        })
        .catch((error) => {
            console.error(error);
            alert("Error adding course");
        });
    };

    return (
        <div className="form-container">

            <h2>Register Available Course</h2>

            <input
                type="text"
                placeholder="Course Name"
                value={course_name}
                onChange={(e) => setCourseName(e.target.value)}
            />

            <br />

            <input
                type="text"
                placeholder="Instructor"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
            />

            <br />

            <input
                type="text"
                placeholder="Duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
            />

            <br />

            <button onClick={handleSubmit}>
                Add Course
            </button>

        </div>
    );
}

export default RegisterAvailableCourse;