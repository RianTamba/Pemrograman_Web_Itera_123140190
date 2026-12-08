
import useBooks from '../../hooks/useBooks';
import BookStats from '../../components/BookStats/BookStats';

function Stats() {
  const { stats } = useBooks();

  return (
    <main className="page-container">
      <header className="page-header">
        <h1>Statistik Buku</h1>
        <p>
          Lihat ringkasan koleksi buku yang kamu miliki.
        </p>
      </header>

      <BookStats stats={stats} />
    </main>
  );
}

export default Stats;