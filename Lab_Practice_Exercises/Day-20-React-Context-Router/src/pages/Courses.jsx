const COURSES = [
  { code: 'FS-101', title: 'Spring Boot & REST APIs', duration: '4 Weeks', level: 'Core' },
  { code: 'FS-201', title: 'Microservices & Spring Cloud', duration: '3 Weeks', level: 'Intermediate' },
  { code: 'FS-301', title: 'React JS, Context & Routing', duration: '3 Weeks', level: 'Core' },
  { code: 'FS-401', title: 'Node.js & Express Foundations', duration: '2 Weeks', level: 'Core' },
];

function Courses() {
  return (
    <section className="card">
      <h2>Curriculum Courses</h2>
      <p className="muted" style={{ marginTop: '0.3rem' }}>
        Available full-stack modules in the Wipro TalentNext track.
      </p>
      <div className="list-grid">
        {COURSES.map((course) => (
          <article className="item-card" key={course.code}>
            <span className="badge">{course.code}</span>
            <h3 style={{ marginTop: '0.45rem' }}>{course.title}</h3>
            <p className="muted">
              {course.duration} &bull; {course.level}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;
