import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";


const initialData = { title: '', author: '', year: '' };

const BookForm = ({ onAddBook }) => {
  const [formData, setFormData] = useState(initialData);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.author || !formData.year) {
      setError("Tous les champs sont obligatoires.");
      return;
    }
    const yearNum = parseInt(formData.year);
    if (isNaN(yearNum) || yearNum > new Date().getFullYear() || yearNum < 1) {
      setError("Veuillez entrer une année de publication valide.");
      return;
    }

    const newBook = {
      id: Date.now(), 
      title: formData.title.trim(),
      author: formData.author.trim(),
      year: yearNum,
      isRead: false,
    };

    onAddBook(newBook);
    setFormData(initialData);
    setError('');
  };

  return (
    <Card className="p-4">
      <CardHeader className="p-0 pb-4">
        <CardTitle className="text-xl">Ajouter un Livre ➕</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="space-y-1">
            <Label htmlFor="title">Titre</Label>
            <Input id="title" name="title" value={formData.title} onChange={handleChange} placeholder="Le Misanthrope" />
          </div>

          <div className="space-y-1">
            <Label htmlFor="author">Auteur</Label>
            <Input id="author" name="author" value={formData.author} onChange={handleChange} placeholder="Molière" />
          </div>

          <div className="space-y-1">
            <Label htmlFor="year">Année de publication</Label>
            <Input 
                id="year" 
                name="year" 
                type="number" 
                value={formData.year} 
                onChange={handleChange} 
                placeholder="1666" 
                max={new Date().getFullYear()}
            />
          </div>
          
          <Button type="submit" className="w-full">
            Ajouter à la Bibliothèque
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

BookForm.propTypes = {
  onAddBook: PropTypes.func.isRequired,
};

export default BookForm;