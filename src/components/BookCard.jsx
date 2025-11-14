import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BookPropType = PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
    isRead: PropTypes.bool.isRequired,
});

const BookCard = ({ book, onToggleRead, onDeleteBook }) => {
  const { id, title, author, year, isRead } = book;

  return (
    <Card className={`transition-shadow hover:shadow-lg ${isRead ? 'border-green-400' : 'border-red-400'}`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">Par **{author}**</p>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm">Publié en : {year}</p>
        <p className={`mt-2 font-medium ${isRead ? 'text-green-600' : 'text-red-600'}`}>
          Statut : {isRead ? '✅ Lu' : '❌ Non Lu'}
        </p>
      </CardContent>

      <CardFooter className="flex justify-between gap-2 pt-0">
        <Button 
          onClick={() => onToggleRead(id)} 
          variant={isRead ? "secondary" : "default"}
          className="flex-1"
        >
          {isRead ? 'Marquer Non Lu' : 'Marquer Lu'}
        </Button>
        <Button 
          onClick={() => onDeleteBook(id)} 
          variant="destructive"
          size="icon"
        >
          🗑️
        </Button>
      </CardFooter>
    </Card>
  );
};

BookCard.propTypes = {
  book: BookPropType.isRequired,
  onToggleRead: PropTypes.func.isRequired,
  onDeleteBook: PropTypes.func.isRequired,
};

export default BookCard;