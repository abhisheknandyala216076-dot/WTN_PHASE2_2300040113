import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import students from './data/students.js';

function App() {
  const [selectedStudent, setSelectedStudent] = useState(students[0]);

  return (
    <div className="page-wrapper">
      <Header />

      <main className="main-content">
        <StudentList
          students={students}
          selectedId={selectedStudent?.id}
          onSelectStudent={setSelectedStudent}
        />
        <StudentDetails student={selectedStudent} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
