import PropTypes from 'prop-types';
import useLocalStorage from '../hooks/useLocalStorage';
import useBookStats from '../hooks/useBookStats';
import BookContext from './BookContext.js';

// Provider untuk menyediakan data buku ke seluruh komponen
export function BookProvider({ children }) {
  const [books, setBooks] = useLocalStorage('my_bookshelf_books', []);

  // Menambahkan buku baru
  const addBook = (book) => {
    const newBook = {
      ...book,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    setBooks((previousBooks) => [...previousBooks, newBook]);
  };

  // Memperbarui data buku
  const updateBook = (id, updatedData) => {
    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === id ? { ...book, ...updatedData } : book
      )
    );
  };

  // Menghapus buku
  const deleteBook = (id) => {
    setBooks((previousBooks) =>
      previousBooks.filter((book) => book.id !== id)
    );
  };

  const stats = useBookStats(books);

  const value = {
    books,
    addBook,
    updateBook,
    deleteBook,
    stats,
  };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
}

BookProvider.propTypes = {
  children: PropTypes.node.isRequired,
};