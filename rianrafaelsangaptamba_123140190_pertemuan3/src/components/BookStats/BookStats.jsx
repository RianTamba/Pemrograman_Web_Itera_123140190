
import PropTypes from 'prop-types';

function BookStats({ stats }) {
  const statItems = [
    {
      label: 'Total Buku',
      value: stats.total,
      description: 'Seluruh koleksi buku',
    },
    {
      label: 'Milik Saya',
      value: stats.owned,
      description: 'Buku yang sudah dimiliki',
    },
    {
      label: 'Sedang Dibaca',
      value: stats.reading,
      description: 'Buku yang sedang dibaca',
    },
    {
      label: 'Ingin Dibeli',
      value: stats.wishlist,
      description: 'Buku dalam daftar keinginan',
    },
  ];

  return (
    <div className="stats-grid">
      {statItems.map((item) => (
        <article className="stats-card" key={item.label}>
          <p>{item.label}</p>
          <h2>{item.value}</h2>
          <small>{item.description}</small>
        </article>
      ))}
    </div>
  );
}

BookStats.propTypes = {
  stats: PropTypes.shape({
    total: PropTypes.number.isRequired,
    owned: PropTypes.number.isRequired,
    reading: PropTypes.number.isRequired,
    wishlist: PropTypes.number.isRequired,
  }).isRequired,
};

export default BookStats;