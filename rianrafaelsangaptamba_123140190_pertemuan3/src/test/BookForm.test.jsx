
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BookForm from '../components/BookForm/BookForm';

describe('BookForm Component', () => {
  // Test 1: Memastikan form tampil
  it('menampilkan form tambah buku', () => {
    render(<BookForm onSubmit={vi.fn()} />);

    expect(screen.getByText('Tambah Buku Baru')).toBeInTheDocument();
    expect(screen.getByLabelText('Judul Buku')).toBeInTheDocument();
    expect(screen.getByLabelText('Nama Penulis')).toBeInTheDocument();
  });

  // Test 2: Memastikan validasi judul
  it('menampilkan pesan error jika judul kosong', () => {
    render(<BookForm onSubmit={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /tambah buku/i }));

    expect(screen.getByText(/judul buku wajib diisi/i)).toBeInTheDocument();
  });

  // Test 3: Memastikan data buku berhasil dikirim
  it('mengirim data ketika form diisi dengan benar', () => {
    const handleSubmit = vi.fn();

    render(<BookForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText('Judul Buku'), {
      target: { value: 'Laskar Pelangi' },
    });

    fireEvent.change(screen.getByLabelText('Nama Penulis'), {
      target: { value: 'Andrea Hirata' },
    });

    fireEvent.click(screen.getByRole('button', { name: /tambah buku/i }));

    expect(handleSubmit).toHaveBeenCalledWith({
      title: 'Laskar Pelangi',
      author: 'Andrea Hirata',
      status: 'milik',
    });
  });
});