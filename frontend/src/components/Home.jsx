import { Link } from "react-router-dom";
import "./Home.css";
function Home() {
    return (
        <div className="container">
            <h1>Course Registration Project</h1>
            <Link to="/register">
                <button>Register a Course</button>
            </Link>
            <br />
            <Link to="/courses">
                <button>Available Courses</button>
            </Link>
            <br />

            <Link to="/students">
                <button>Enrolled Students</button>
            </Link>
        </div>
    );
}
export default Home;
