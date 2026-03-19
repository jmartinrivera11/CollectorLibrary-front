import Forms from './components/forms/forms';
import styles from './components/forms/forms.module.css';

const authorFields = [
  { name: 'first_name', label: 'First name' },
  { name: 'last_name', label: 'Last name' },
  { name: 'birth_year', label: 'Birth year' },
  { name: 'nationality', label: 'Nationality' },
];

const bookFields = [
  { name: 'title', label: 'Title', required: true },
  {
    name: 'authorId',
    label: 'Author',
    type: 'select',
    options: [{ value: '', label: '' }],
  },
  { name: 'genre', label: 'Genre' },
  { name: 'publication_year', label: 'Publication year' },
  { name: 'isbn', label: 'ISBN', required: true },
  { name: 'page_count', label: 'Page count', type: 'number' },
];

function App() {
  const handleAuthorSubmit = (values) => {
    const hasValue = Object.values(values).some((value) => value.trim() !== '');

    if (!hasValue) {
      return { ok: false, error: 'Ingresa al menos un dato del author.' };
    }

    return {
      ok: true,
      message: 'Author creado correctamente.',
      logLabel: 'Author enviado:',
      payload: {
        first_name: values.first_name.trim(),
        last_name: values.last_name.trim(),
        birth_year: values.birth_year.trim(),
        nationality: values.nationality.trim(),
      },
    };
  };

  const handleBookSubmit = (values) => {
    if (!values.title.trim() || !values.isbn.trim()) {
      return { ok: false, error: 'Title e ISBN son requeridos.' };
    }

    return {
      ok: true,
      message: 'Book creado correctamente.',
      logLabel: 'Book enviado:',
      payload: {
        title: values.title.trim(),
        authorId: values.authorId ? Number(values.authorId) : null,
        genre: values.genre.trim(),
        publication_year: values.publication_year.trim(),
        isbn: values.isbn.trim(),
        page_count: values.page_count ? Number(values.page_count) : null,
      },
    };
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <Forms
          title="Crear Author"
          fields={authorFields}
          submitLabel="Crear author"
          onSubmit={handleAuthorSubmit}
        />

        <Forms
          title="Crear Book"
          fields={bookFields}
          submitLabel="Crear book"
          onSubmit={handleBookSubmit}
        />
      </div>
    </div>
  );
}

export default App;