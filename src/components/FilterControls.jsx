import React from 'react';
import PropTypes from 'prop-types';

/**
 * Gère les contrôles de filtre par statut et le champ de recherche.
 */
const FilterControls = ({ filterStatus, searchTerm, onFilterChange, onSearchChange }) => {
  
  const handleFilterClick = (status) => {
    onFilterChange(status);
  };

  const handleSearchInput = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className="controls">
      {/* Contrôles de Filtre par Statut */}
      <div className="filter-group">
        <button 
          onClick={() => handleFilterClick('all')} 
          className={filterStatus === 'all' ? 'active' : ''}
        >
          Tous
        </button>
        <button 
          onClick={() => handleFilterClick('read')} 
          className={filterStatus === 'read' ? 'active' : ''}
        >
          Lus
        </button>
        <button 
          onClick={() => handleFilterClick('unread')} 
          className={filterStatus === 'unread' ? 'active' : ''}
        >
          Non Lus
        </button>
      </div>

      {/* Champ de Recherche */}
      <input
        type="text"
        placeholder="Rechercher par titre ou auteur..."
        value={searchTerm}
        onChange={handleSearchInput}
        className="search-input"
      />
    </div>
  );
};

FilterControls.propTypes = {
  filterStatus: PropTypes.string.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func.isRequired,
};

export default FilterControls;