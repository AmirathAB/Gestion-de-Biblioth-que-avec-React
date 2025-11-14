import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; 

const LibraryStats = ({ totalBooks, readBooksCount }) => {
  const percentage = totalBooks > 0 ? ((readBooksCount / totalBooks) * 100).toFixed(1) : 0;
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Statistiques 📊</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p>Total de livres : <span className="font-bold">{totalBooks}</span></p>
        <p>Livres lus : <span className="font-bold text-green-600">{readBooksCount}</span></p>
        <p className="pt-2 text-sm text-muted-foreground">
          Taux de lecture : <span className="font-bold">{percentage} %</span>
        </p>
      </CardContent>
    </Card>
  );
};

LibraryStats.propTypes = {
  totalBooks: PropTypes.number.isRequired,
  readBooksCount: PropTypes.number.isRequired,
};

export default LibraryStats;