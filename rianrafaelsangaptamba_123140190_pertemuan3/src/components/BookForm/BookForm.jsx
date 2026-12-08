
import { useState } from 'react';
import PropTypes from 'prop-types';

function BookForm({
  onSubmit,
  initialData = null,
  onCancel = () => {},
}) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [author, setAuthor] = useState(initialData?.author ?? '');
  const [status, setStatus] = useState(initialData?.status ?? 'milik');
  const [errors, setErrors] = useState({});

  // Memvalidasi dan mengirim data buku
  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Judul buku wajib diisi.';
    }

    if (!author.trim()) {
      newErrors.author = 'Nama penulis wajib diisi.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      status,
    });

    setTitle('');
    setAuthor('');
    setStatus('milik');
    setErrors({});
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{initialData ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>

      <div className="form-group">
        <label htmlFor="title">Judul Buku</label>
        <input
          id="title"
          type="text"
          placeholder="Masukkan judul buku"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setErrors((prev) => ({ ...prev, title: '' }));
          }}
          className={errors.title ? 'input-error' : ''}
        />
        {errors.title && (
          <small className="error-message">{errors.title}</small>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="author">Nama Penulis</label>
        <input
          id="author"
          type="text"
          placeholder="Masukkan nama penulis"
          value={author}
          onChange={(event) => {
            setAuthor(event.target.value);
            setErrors((prev) => ({ ...prev, author: '' }));
          }}
          className={errors.author ? 'input-error' : ''}
        />
        {errors.author && (
          <small className="error-message">{errors.author}</small>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="status">Status Buku</label>
        <select
          id="status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="milik">Milik Saya</option>
          <option value="baca">Sedang Dibaca</option>
          <option value="beli">Ingin Dibeli</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {initialData ? 'Simpan Perubahan' : 'Tambah Buku'}
        </button>

        {initialData && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

BookForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    status: PropTypes.oneOf(['milik', 'baca', 'beli']).isRequired,
  }),
  onCancel: PropTypes.func,
};

export default BookForm;