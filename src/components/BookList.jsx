import React from 'react';
import PropTypes from 'prop-types';
import BookCard from './BookCard';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


const BookList = ({ books, filterStatus, searchTerm, onFilterChange, onSearchChange, onToggleRead, onDeleteBook }) => {
  
  const FilterButton = ({ status, children }) => (
    <Button 
      variant={filterStatus === status ? "default" : "outline"}
      onClick={() => onFilterChange(status)}
    >
      {children}
    </Button>
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Ma Collection ({books.length} Livres Affichés)</h2>
      
      {/* Contrôles de Filtre & Recherche */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        
        {/* Filtres de statut */}
        <div className="flex gap-2">
          <FilterButton status="all">Tous</FilterButton>
          <FilterButton status="read">Lus</FilterButton>
          <FilterButton status="unread">Non Lus</FilterButton>
        </div>

        {/* Barre de Recherche */}
        <Input
          type="text"
          placeholder="Rechercher par titre ou auteur..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 min-w-[200px]"
        />
      </div>
      
      {/* Affichage de la Liste */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length > 0 ? (
          books.map(book => (
            <BookCard 
              key={book.id} 
              book={{ ...book, year: parseInt(book.year) }} 
              onToggleRead={onToggleRead} 
              onDeleteBook={onDeleteBook} 
            />
          ))
        ) : (
          <p className="md:col-span-3 text-center text-muted-foreground p-6 border rounded-lg">
            Aucun livre trouvé correspondant à vos critères.
          </p>
        )}
      </div>
    </div>
  );
};

BookList.propTypes = {
  books: PropTypes.array.isRequired, 
  filterStatus: PropTypes.string.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onToggleRead: PropTypes.func.isRequired,
  onDeleteBook: PropTypes.func.isRequired,
};

export default BookList;