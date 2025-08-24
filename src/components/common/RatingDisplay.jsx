import React from 'react';
import { Rating, Typography, Stack } from '@mui/material';

const RatingDisplay = ({ value, label, showValue = true, size = 'medium', readOnly = true }) => {
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      {label && (
        <Typography variant="body2" className="min-w-20">
          {label}:
        </Typography>
      )}
      <Rating
        value={value}
        readOnly={readOnly}
        size={size}
        precision={0.1}
      />
      {showValue && (
        <Typography variant="body2" color="text.secondary">
          {value.toFixed(1)}
        </Typography>
      )}
    </Stack>
  );
};

export default RatingDisplay;