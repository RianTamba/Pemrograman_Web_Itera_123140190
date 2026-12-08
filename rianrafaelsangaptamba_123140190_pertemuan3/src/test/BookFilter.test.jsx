
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BookFilter from '../components/BookFilter/BookFilter';

describe('BookFilter Component', () => {
  // Test 4: Memastikan input pencarian berfungsi
  it('memanggil fungsi pencarian ketika pengguna mengetik', () => {
    const handleSearchChange = vi.fn();

    render(
      <BookFilter
        search=""
        onSearchChange={handleSearchChange}
        filter="semua"
        onFilterChange={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText('Cari buku'), {
      target: { value: 'Laskar Pelangi' },
    });

    expect(handleSearchChange).toHaveBeenCalledWith('Laskar Pelangi');
  });

  // Test 5: Memastikan filter status berfungsi
  it('memanggil fungsi filter ketika status dipilih', () => {
    const handleFilterChange = vi.fn();

    render(
      <BookFilter
        search=""
        onSearchChange={vi.fn()}
        filter="semua"
        onFilterChange={handleFilterChange}
      />
    );

    fireEvent.change(screen.getByLabelText('Filter status buku'), {
      target: { value: 'milik' },
    });

    expect(handleFilterChange).toHaveBeenCalledWith('milik');
  });
});