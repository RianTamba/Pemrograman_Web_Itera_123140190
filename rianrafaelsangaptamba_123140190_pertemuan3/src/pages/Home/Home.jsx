
import { useState } from 'react';
import useBooks from '../../hooks/useBooks';
import BookForm from '../../components/BookForm/BookForm';
import BookList from '../../components/BookList/BookList';
import BookFilter from '../../components/BookFilter/BookFilter';

function Home() {
  const { books, addBook, updateBook, deleteBook } = useBooks();

  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('semua');

  // Menangani penambahan dan perubahan data buku
  const handleSubmit = (bookData) => {
    if (editingBook) {
      updateBook(editingBook.id, bookData);
      setEditingBook(null);
    } else {
      addBook(bookData);
    }
  };

  // Memilih buku yang akan diedit
  const handleEdit = (book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mencari dan memfilter buku
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'semua' || book.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="page-container">
      <header className="page-header">
        <h1>Perpustakaan Pribadi</h1>
        <p>Catat dan kelola koleksi buku pribadimu.</p>
      </header>

      <BookForm
        key={editingBook?.id ?? 'new'}
        onSubmit={handleSubmit}
        initialData={editingBook}
        onCancel={() => setEditingBook(null)}
      />

      <section className="content-section">
        <div className="section-heading">
          <h2>Daftar Buku</h2>
          <span>{filteredBooks.length} buku</span>
        </div>

        <BookFilter
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
        />

        <BookList
          books={filteredBooks}
          onEdit={handleEdit}
          onDelete={deleteBook}
        />
      </section>
    </main>
  );
}

export default Home;