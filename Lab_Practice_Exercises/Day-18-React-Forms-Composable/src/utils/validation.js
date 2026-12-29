const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ROLL_REGEX = /^[A-Za-z0-9-]{4,15}$/;

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics & Comm.',
  'Data Science',
  'Mechanical Engineering',
];

export function validateStudent(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Student name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required.';
  } else if (!ROLL_REGEX.test(values.rollNumber.trim())) {
    errors.rollNumber = 'Use 4–15 alphanumeric characters (e.g., CS202501 or WTN-101).';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.department) {
    errors.department = 'Please select a department.';
  }

  if (!values.gender) {
    errors.gender = 'Please select a gender.';
  }

  return errors;
}
