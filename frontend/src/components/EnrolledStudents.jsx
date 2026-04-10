import { useEffect, useState } from "react";
import axios from "axios";
import "./EnrolledStudents.css";
function EnrolledStudents() {
    const [students, setStudents] = useState([]);
    useEffect(() => {
        15
        axios.get("http://localhost:8080/students")
            .then((response) => {
                setStudents(response.data);
            });
    }, []);
    return (
        <div className="list-container">
            <h2>Enrolled Students</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Course ID</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.studentName}</td>
                            <td>{s.email}</td>
                            <td>{s.courseId}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default EnrolledStudents;