import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCourses, deleteCourse } from "../../courseStorage";
import CourseCard from "../../components/coursecard";
import Loader from "../../components/PageLoader";
import toast from "react-hot-toast";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCourses = () => {
    setCourses(getCourses());
  };

  useEffect(() => {
    // simulate loading animation
    setTimeout(() => {
      loadCourses();
      setLoading(false);
    }, 500);
  }, []);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this course?")) {
      deleteCourse(id);
      loadCourses();
      toast.success("Course Deleted!");
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h2 style={styles.headline}>My Courses</h2>
        <Link to="/courses/add" style={styles.addButton}>+ Add Course</Link>
      </header>

      <div style={styles.list}>
        {courses.length === 0 ? (
          <p style={styles.noData}>No courses added yet 👀</p>
        ) : (
          courses.map((course) => (
            <CourseCard key={course.id} course={course} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}

const neonGradient = "linear-gradient(90deg,#ff4c8b,#ffb347,#4dd5ff)";

const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "radial-gradient(circle at top, #12121c, #000)",
    color: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    alignItems: "center",
  },
  headline: {
    fontSize: "26px",
    background: neonGradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: "700",
  },
  addButton: {
    padding: "10px 14px",
    border: "none",
    color: "#fff",
    fontWeight: "700",
    borderRadius: "10px",
    cursor: "pointer",
    background: neonGradient,
    textDecoration: "none",
  },
  list: {
    marginTop: "10px",
  },
  noData: {
    opacity: 0.7,
    marginTop: "20px",
    fontSize: "16px",
  },
};
