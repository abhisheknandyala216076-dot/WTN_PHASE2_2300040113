import { useState } from 'react';

function StudentTable({
  students,
  loading,
  searchQuery,
  onSearchChange,
  onRefresh,
  onEdit,
  onDelete,
  busyId,
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Student Records</h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className="badge">{students.length} shown</span>
          <button type="button" className="btn btn-sm" onClick={onRefresh} disabled={loading}>
            Refresh
          </button>
        </div>
      </div>

      <div className="search-row">
        <input
          type="text"
          placeholder="Search by name, roll number, department, or email..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search students"
        />
        {searchQuery && (
          <button type="button" className="btn" onClick={() => onSearchChange('')}>
            Clear
          </button>
        )}
      </div>

      {loading ? (
        <div className="spinner-box" role="status">
          <div className="spinner" />
          <span>Loading students...</span>
        </div>
      ) : students.length === 0 ? (
        <div className="empty-state">
          {searchQuery
            ? `No students match "${searchQuery}".`
            : 'No student records found. Register a new student using the form.'}
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <strong>{student.rollNumber || `#${student.id}`}</strong>
                  </td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.email}</td>
                  <td>{student.marks ?? '—'}</td>
                  <td>
                    <div className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => {
                          setConfirmDeleteId(null);
                          onEdit(student);
                        }}
                        disabled={busyId === student.id}
                      >
                        Edit
                      </button>

                      {confirmDeleteId === student.id ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={async () => {
                              await onDelete(student.id);
                              setConfirmDeleteId(null);
                            }}
                            disabled={busyId === student.id}
                          >
                            {busyId === student.id ? 'Deleting...' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => setConfirmDeleteId(null)}
                            disabled={busyId === student.id}
                          >
                            No
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => setConfirmDeleteId(student.id)}
                          disabled={busyId === student.id}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentTable;
