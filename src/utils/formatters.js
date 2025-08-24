import { SeatClass } from '../types/enums';

export const formatRating = (rating) => {
  return `${rating.toFixed(1)} out of 5`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatSeatClass = (seatClass) => {
  switch (seatClass) {
    case SeatClass.ECONOMY:
      return 'Economy';
    case SeatClass.PREMIUM_ECONOMY:
      return 'Premium Economy';
    case SeatClass.BUSINESS:
      return 'Business';
    case SeatClass.FIRST:
      return 'First Class';
    default:
      return seatClass;
  }
};

export const formatAirportCode = (code) => {
  return code.toUpperCase();
};