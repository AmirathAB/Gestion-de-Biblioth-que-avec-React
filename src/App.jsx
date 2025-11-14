import React, { useMemo, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import LibraryStats from './components/LibraryStats';

// Données initiales
const initialBooks = [
  { id: 1, title: 'Le Seigneur des Anneaux', author: 'J.R.R. Tolkien', year: 1954, isRead: true },
  { id: 2, title: 'Dune', author: 'Frank Herbert', year: 1965, isRead: false },
  { id: 3, title: '1984', author: 'George Orwell', year: 1949, isRead: false },
];


function App() {
  const [books, setBooks] = useLocalStorage('shadcnLibraryBooks', initialBooks);
  const [filterStatus, setFilterStatus] = useState('all'); 
  const [searchTerm, setSearchTerm] = useState('');
  
  // --- Fonctions CRUD ---
  const addBook = (newBook) => setBooks(prevBooks => [...prevBooks, newBook]);

  const toggleReadStatus = (id) => {
    setBooks(prevBooks => 
      prevBooks.map(book => 
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  };

  const deleteBook = (id) => setBooks(prevBooks => prevBooks.filter(book => book.id !== id));

  // --- Logique de Filtrage et Recherche (Optimisée) ---
  const filteredAndSearchedBooks = useMemo(() => {
    let result = books;

    // 1. Filtrage
    if (filterStatus === 'read') {
      result = result.filter(book => book.isRead);
    } else if (filterStatus === 'unread') {
      result = result.filter(book => !book.isRead);
    }

    // 2. Recherche
    if (searchTerm.trim()) {
      const lowerCaseSearch = searchTerm.toLowerCase().trim();
      result = result.filter(book => 
        book.title.toLowerCase().includes(lowerCaseSearch) ||
        book.author.toLowerCase().includes(lowerCaseSearch)
      );
    }
    
    return result;
  }, [books, filterStatus, searchTerm]);

  // --- Statistiques ---
  const totalBooks = books.length;
  const readBooksCount = books.filter(book => book.isRead).length;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-extrabold text-center mb-8">
        Gestionnaire de Bibliothèque 
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {}
        <aside className="lg:w-1/4 space-y-8">
          <BookForm onAddBook={addBook} />
          <LibraryStats totalBooks={totalBooks} readBooksCount={readBooksCount} />
        </aside>
        
        {}
        <main className="lg:w-3/4">
          <BookList 
            books={filteredAndSearchedBooks}
            filterStatus={filterStatus}
            searchTerm={searchTerm}
            onFilterChange={setFilterStatus}
            onSearchChange={setSearchTerm}
            onToggleRead={toggleReadStatus}
            onDeleteBook={deleteBook}
          />
        </main>
      </div>
    </div>
  );
}

export default App;