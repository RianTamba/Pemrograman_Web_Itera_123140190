
import { useMemo } from 'react';

// Custom Hook untuk menghitung statistik koleksi buku
function useBookStats(books) {
  const stats = useMemo(() => ({
    total: books.length,
    owned: books.filter((book) => book.status === 'milik').length,
    reading: books.filter((book) => book.status === 'baca').length,
    wishlist: books.filter((book) => book.status === 'beli').length,
  }), [books]);

  return stats;
}

export default useBookStats;