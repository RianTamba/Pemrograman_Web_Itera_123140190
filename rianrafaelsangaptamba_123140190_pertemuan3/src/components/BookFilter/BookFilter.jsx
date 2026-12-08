
import PropTypes from 'prop-types';

function BookFilter({
  search,
  onSearchChange,
  filter,
  onFilterChange,
}) {
  return (
    <div className="book-filter">
      <input
        type="text"
        placeholder="Cari judul atau nama penulis..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="Cari buku"
      />

      <select
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
        aria-label="Filter status buku"
      >
        <option value="semua">Semua Status</option>
        <option value="milik">Milik Saya</option>
        <option value="baca">Sedang Dibaca</option>
        <option value="beli">Ingin Dibeli</option>
      </select>
    </div>
  );
}

BookFilter.propTypes = {
  search: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default BookFilter;