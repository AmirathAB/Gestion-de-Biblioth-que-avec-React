/**
 * @param {string} value 
 * @param {string} fieldName 
 * @returns {string | null} 
 */
export const validateText = (value, fieldName) => {
  if (!value || String(value).trim() === '') {
    return `Le champ "${fieldName}" est requis.`;
  }
  return null;
};

/**
 * @param {string} yearValue 
 * @returns {string | null} 
 */
export const validateYear = (yearValue) => {
  const currentYear = new Date().getFullYear();
  const year = parseInt(yearValue);

  if (!yearValue || String(yearValue).trim() === '') {
    return "L'année de publication est requise.";
  }

  if (isNaN(year) || year < 1 || year > currentYear) {
    return `L'année doit être un nombre valide (entre 1 et ${currentYear}).`;
  }
  
  return null;
};

/**
 * @param {object} formData 
 * @returns {object} 
 */
export const validateBookForm = (formData) => {
  let errors = {};
  
  const titleError = validateText(formData.title, 'Titre');
  if (titleError) {
    errors.title = titleError;
  }

  const authorError = validateText(formData.author, 'Auteur');
  if (authorError) {
    errors.author = authorError;
  }

  const yearError = validateYear(formData.year);
  if (yearError) {
    errors.year = yearError;
  }

  return errors;
};