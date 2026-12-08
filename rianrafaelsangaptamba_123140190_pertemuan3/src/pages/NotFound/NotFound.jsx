
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="page-container">
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <p>Maaf, halaman yang kamu cari tidak tersedia.</p>
      <Link to="/">Kembali ke Beranda</Link>
    </main>
  );
}

NotFound.propTypes = {};

export default NotFound;