import { useState } from "react";

function App() {
  const [course, setCourse] = useState("");
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  function addCourse() {
    setCourses([...courses, course]);
    setCourse("");
  }

  function removeCourse(index) {
    setCourses(courses.filter((c, i) => i !== index));
  }

  return (
    <div>
      <h1>Course Manager</h1>

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button onClick={addCourse}>Add</button>

      <br /><br />

      <input
        type="text"
        placeholder="Search Course"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {courses
        .filter((c) =>
          c.toLowerCase().includes(search.toLowerCase())
        )
        .map((c, index) => (
          <p key={index}>
            {c}
            <button onClick={() => removeCourse(index)}>
              Remove
            </button>
          </p>
        ))}
    </div>
  );
}

export default App;
