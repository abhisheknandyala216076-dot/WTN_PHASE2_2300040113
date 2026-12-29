import { useRef, useState } from 'react';
import { FormField } from './ComposableUI.jsx';
import { DEPARTMENTS, validateStudent } from '../utils/validation.js';

const EMPTY_FORM = {
  name: '',
  rollNumber: '',
  email: '',
  department: '',
  gender: '',
};

/**
 * Reusable StudentRegistrationForm supporting both:
 * - mode="controlled" (React state drives every input)
 * - mode="uncontrolled" (useRef reads DOM values on submit)
 */
function StudentRegistrationForm({ mode = 'controlled', onRegister }) {
  // Controlled state
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Uncontrolled refs
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const deptRef = useRef(null);
  const formRef = useRef(null);

  const isControlled = mode === 'controlled';

  const handleControlledChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleReset = () => {
    setErrors({});
    if (isControlled) {
      setFormData(EMPTY_FORM);
    } else {
      formRef.current?.reset();
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    let payload;
    if (isControlled) {
      payload = { ...formData };
    } else {
      const checkedGender = formRef.current?.querySelector('input[name="uncontrolled-gender"]:checked');
      payload = {
        name: nameRef.current?.value ?? '',
        rollNumber: rollRef.current?.value ?? '',
        email: emailRef.current?.value ?? '',
        department: deptRef.current?.value ?? '',
        gender: checkedGender?.value ?? '',
      };
    }

    const validationErrors = validateStudent(payload);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onRegister({
      ...payload,
      name: payload.name.trim(),
      rollNumber: payload.rollNumber.trim().toUpperCase(),
      email: payload.email.trim(),
      mode: isControlled ? 'Controlled' : 'Uncontrolled',
      id: Date.now(),
    });

    handleReset();
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="note-box">
        {isControlled ? (
          <>
            <strong>Controlled mode:</strong> React <code>useState</code> is the single source of
            truth for every input via <code>value</code> + <code>onChange</code>.
          </>
        ) : (
          <>
            <strong>Uncontrolled mode:</strong> Native DOM elements hold their own values and are
            read directly via <code>useRef</code> on form submission.
          </>
        )}
      </div>

      <FormField
        id={`${mode}-name`}
        label="Student Name"
        required
        error={errors.name}
      >
        <input
          id={`${mode}-name`}
          type="text"
          placeholder="e.g., Aarav Sharma"
          className={errors.name ? 'input-error' : ''}
          {...(isControlled
            ? {
                value: formData.name,
                onChange: (e) => handleControlledChange('name', e.target.value),
              }
            : { ref: nameRef, defaultValue: '' })}
        />
      </FormField>

      <FormField
        id={`${mode}-roll`}
        label="Roll Number"
        required
        error={errors.rollNumber}
      >
        <input
          id={`${mode}-roll`}
          type="text"
          placeholder="e.g., CS202501 or WTN-101"
          className={errors.rollNumber ? 'input-error' : ''}
          {...(isControlled
            ? {
                value: formData.rollNumber,
                onChange: (e) => handleControlledChange('rollNumber', e.target.value),
              }
            : { ref: rollRef, defaultValue: '' })}
        />
      </FormField>

      <FormField
        id={`${mode}-email`}
        label="Email Address"
        required
        error={errors.email}
      >
        <input
          id={`${mode}-email`}
          type="email"
          placeholder="e.g., aarav@university.edu"
          className={errors.email ? 'input-error' : ''}
          {...(isControlled
            ? {
                value: formData.email,
                onChange: (e) => handleControlledChange('email', e.target.value),
              }
            : { ref: emailRef, defaultValue: '' })}
        />
      </FormField>

      <FormField
        id={`${mode}-dept`}
        label="Department"
        required
        error={errors.department}
      >
        <select
          id={`${mode}-dept`}
          className={errors.department ? 'input-error' : ''}
          {...(isControlled
            ? {
                value: formData.department,
                onChange: (e) => handleControlledChange('department', e.target.value),
              }
            : { ref: deptRef, defaultValue: '' })}
        >
          <option value="">-- Select Department --</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id={`${mode}-gender`}
        label="Gender"
        required
        error={errors.gender}
      >
        <div className="radio-group" role="radiogroup" aria-label="Gender">
          {['Male', 'Female', 'Other'].map((option) => (
            <label className="radio-label" key={option}>
              <input
                type="radio"
                name={isControlled ? 'controlled-gender' : 'uncontrolled-gender'}
                value={option}
                {...(isControlled
                  ? {
                      checked: formData.gender === option,
                      onChange: (e) => handleControlledChange('gender', e.target.value),
                    }
                  : {})}
              />
              {option}
            </label>
          ))}
        </div>
      </FormField>

      <div className="btn-row">
        <button type="submit" className="btn btn-primary">
          Register Student ({isControlled ? 'Controlled' : 'Uncontrolled'})
        </button>
        <button type="button" className="btn" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
}

export default StudentRegistrationForm;
