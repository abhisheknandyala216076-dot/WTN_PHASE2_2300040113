import { createContext, useContext, useState } from 'react';

const StudentContext = createContext(null);

const INITIAL_STUDENTS = [
  { id: 'S101', name: 'Aarav Sharma', department: 'CSE', cgpa: 9.1 },
  { id: 'S102', name: 'Priya Nair', department: 'IT', cgpa: 8.8 },
  { id: 'S103', name: 'Sneha Kulkarni', department: 'CSE', cgpa: 9.4 },
  { id: 'S104', name: 'Karthik Reddy', department: 'Data Science', cgpa: 8.9 },
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const addStudent = (student) => {
    setStudents((prev) => [
      ...prev,
      { ...student, id: `S${101 + prev.length}` },
    ]);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentProvider');
  }
  return context;
}
