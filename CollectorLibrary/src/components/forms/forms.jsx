import { useState } from 'react';
import styles from './forms.module.css';

function Forms({ title, fields, submitLabel, onSubmit }) {
  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = '';
    return acc;
  }, {});

  const [values, setValues] = useState(initialValues);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    const result = onSubmit(values);

    if (!result.ok) {
      console.warn('Validacion fallida:', title, result.error || 'Error en el formulario.');
      setError(result.error || 'Error en el formulario.');
      return;
    }

    console.log(result.logLabel || 'Datos enviados:', result.payload || values);
    setMessage(result.message || 'Formulario enviado correctamente.');
    setValues(initialValues);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formTitle}>{title}</div>

      {fields.map((field) => (
        <div className={styles.fieldGroup} key={field.name}>
          <label className={styles.label}>{field.label}</label>

          {field.type === 'select' ? (
            <select
              className={styles.select}
              name={field.name}
              value={values[field.name]}
              onChange={handleChange}
              required={field.required}
            >
              {(field.options || []).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              className={styles.input}
              type={field.type || 'text'}
              name={field.name}
              value={values[field.name]}
              onChange={handleChange}
              required={field.required}
            />
          )}
        </div>
      ))}

      <button type="submit" className={styles.button}>
        {submitLabel}
      </button>

      {message && <div className={`${styles.message} ${styles.success}`}>{message}</div>}
      {error && <div className={`${styles.message} ${styles.error}`}>{error}</div>}
    </form>
  );
}

export default Forms;