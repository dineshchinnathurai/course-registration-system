import { useState } from "react";
import axios from "axios";
import "./RegisterCourse.css";
function RegisterCourse() {
    const [studentName, setStudentName] = useState("");
    const [email, setEmail] = useState(""); 
    const [courseId, setCourseId] = useState("");
    const handleSubmit = () => {
        if (studentName === "" || email === "" || courseId === "") {
            alert("Please fill all fields");
            return;
        }
        axios.post("http://localhost:8080/students", {
            studentName: studentName,
            email: email,
            courseId: Number(courseId)
        })
              .then(() => {

            alert("Student Registered Successfully");

            // Reset form
            setStudentName("");
            setEmail("");
            setCourseId("");

        })
        .catch((error) => {

            console.error(error);
            alert("Error registering student");

        });
    };

    return (
        <div className="form-container">
            <h2>Register Course</h2>
            <input
                type="text"
                placeholder="Student Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
            />
            <br />
            <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <input
                type="text"
                placeholder="Course ID"
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
            />
            <br />
            <button onClick={handleSubmit}>
                Register
            </button>
        </div>
    );
}
export default RegisterCourse;