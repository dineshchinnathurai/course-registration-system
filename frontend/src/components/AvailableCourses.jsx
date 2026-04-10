import { useEffect, useState } from "react"; 
import axios from "axios"; 
import "./AvailableCourses.css";
function AvailableCourses() {
    const [courses, setCourses] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:8080/courses")
            .then((response) => {
                setCourses(response.data);
            });
    }, []);
    return (
        <div className="list-container">
            <h2>Available Courses</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Course Name</th>
                        <th>Instructor</th>
                        <th>Duration</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map((c) => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>{c.course_name}</td>
                            <td>{c.instructor}</td>
                            <td>{c.duration}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default AvailableCourses;