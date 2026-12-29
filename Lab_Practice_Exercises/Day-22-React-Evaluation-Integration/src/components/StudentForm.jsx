import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  name: '',
  rollNumber: '',
  email: '',
  department: 'Computer Science',
  marks: '',
};

const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics & Comm.',
  'Data Science',
  'Mechanical Engineering',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function StudentForm({ editingStudent, onSave, onCancelEdit, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name ?? '',
        rollNumber: editingStudent.rollNumber ?? '',
        email: editingStudent.email ?? '',
        department: editingStudent.department ?? 'Computer Science',
        marks: editingStudent.marks ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingStudent]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.rollNumber.trim()) nextErrors.rollNumber = 'Roll number is required.';
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const marksNum = Number(form.marks);
    if (form.marks === '' || Number.isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      nextErrors.marks = 'Marks must be between 0 and 100.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const ok = await onSave({
      name: form.name.trim(),
      rollNumber: form.rollNumber.trim().toUpperCase(),
      email: form.email.trim(),
      department: form.department,
      marks: Number(form.marks),
    });

    if (ok && !editingStudent) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>{editingStudent ? 'Update Student' : 'Register Student'}</h2>
        <span className="badge">{editingStudent ? `ID #${editingStudent.id}` : 'POST'}</span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="s-name">Full Name</label>
          <input
            id="s-name"
            type="text"
            placeholder="e.g., Rohan Verma"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            disabled={submitting}
          />
          {errors.name && <div className="error-text">{errors.name}</div>}
        </div>

        <div className="field">
          <label htmlFor="s-roll">Roll Number</label>
          <input
            id="s-roll"
            type="text"
            placeholder="e.g., CS202505"
            value={form.rollNumber}
            onChange={(e) => handleChange('rollNumber', e.target.value)}
            disabled={submitting}
          />
          {errors.rollNumber && <div className="error-text">{errors.rollNumber}</div>}
        </div>

        <div className="field">
          <label htmlFor="s-email">Email Address</label>
          <input
            id="s-email"
            type="email"
            placeholder="e.g., rohan@campus.edu"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            disabled={submitting}
          />
          {errors.email && <div className="error-text">{errors.email}</div>}
        </div>

        <div className="field">
          <label htmlFor="s-dept">Department</label>
          <select
            id="s-dept"
            value={form.department}
            onChange={(e) => handleChange('department', e.target.value)}
            disabled={submitting}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="s-marks">Marks (0–100)</label>
          <input
            id="s-marks"
            type="number"
            min="0"
            max="100"
            placeholder="e.g., 88"
            value={form.marks}
            onChange={(e) => handleChange('marks', e.target.value)}
            disabled={submitting}
          />
          {errors.marks && <div className="error-text">{errors.marks}</div>}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? 'Saving...'
              : editingStudent
              ? 'Save Changes'
              : 'Register Student'}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn"
              onClick={onCancelEdit}
              disabled={submitting}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
