import PropTypes from 'prop-types';

export const BookPropType = PropTypes.shape({
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  year: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  isRead: PropTypes.bool.isRequired,
});


export const BooksListPropType = PropTypes.arrayOf(BookPropType);