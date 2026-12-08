
import PropTypes from 'prop-types';

function BookCard({ book, onEdit, onDelete }) {
  const statusLabels = {
    milik: 'Milik Saya',
    baca: 'Sedang Dibaca',
    beli: 'Ingin Dibeli',
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus buku "${book.title}"?`
    );

    if (confirmed) {
      onDelete(book.id);
    }
  };

  return (
    <article className="book-card">
      <div className="book-info">
        <span className={`book-status status-${book.status}`}>
          {statusLabels[book.status]}
        </span>

        <h3>{book.title}</h3>
        <p>Penulis: {book.author}</p>
      </div>

      <div className="book-actions">
        <button
          type="button"
          className="btn-edit"
          onClick={() => onEdit(book)}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn-delete"
          onClick={handleDelete}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}

BookCard.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    status: PropTypes.oneOf(['milik', 'baca', 'beli']).isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default BookCard;