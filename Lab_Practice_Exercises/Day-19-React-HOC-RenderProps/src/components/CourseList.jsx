function CourseList({ courses, showCredits }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Course List</h2>
        <span className="badge">withLogger(CourseList)</span>
      </div>
      <ul className="item-list">
        {courses.map((course) => (
          <li className="list-item" key={course.code}>
            <div>
              <strong>{course.title}</strong>
              <div className="muted">
                {course.code} &bull; {course.instructor}
              </div>
            </div>
            {showCredits && <span className="badge badge-teal">{course.credits} credits</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CourseList;
