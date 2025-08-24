import React, { useContext } from 'react';
import { Card, CardContent, Typography, Stack, Divider } from '@mui/material';
import RatingDisplay from '../common/RatingDisplay';
import ActionButtons from '../common/ActionButtons';
import { UserContext } from '../context/UserContext';

const ReviewCard = ({ review, airline, onEdit, onDelete }) => {
  const { user } = useContext(UserContext);
  return (
    <Card className="h-full">
      <CardContent>
        <Stack spacing={2}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Stack>
              <Typography variant="h6" component="h3">
                {airline.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {review.id} • {review.from} → {review.to}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              {(onEdit || onDelete) && user && (user.email === review.accountemail) && (
                <ActionButtons
                  onEdit={onEdit ? () => onEdit(review) : null}
                  onDelete={onDelete ? () => onDelete(review) : null}
                  editTooltip="Edit Review"
                  deleteTooltip="Delete Review"
                />
              )}
            </Stack>
          </Stack>

          {/* Overall Rating */}
          <RatingDisplay
            value={review.rating}
            label="Overall"
            showValue={true}
          />

          {/* Review Content */}
          <Typography variant="body2" color="text.secondary">
            {review.review}
          </Typography>

          <Divider />

          {/* Detailed Ratings */}
          <Stack spacing={1}>
            <Typography variant="body2" fontWeight="medium">
              Detailed Ratings
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={2}>
              <RatingDisplay value={review.ratings[0]} label="Service" size="small" />
              <RatingDisplay value={review.ratings[1]} label="Food" size="small" />
              <RatingDisplay value={review.ratings[2]} label="Legroom" size="small" />
              <RatingDisplay value={review.ratings[3]} label="Comfort" size="small" />
              <RatingDisplay value={review.ratings[4]} label="Entertainment" size="small" />
              <RatingDisplay value={review.ratings[5]} label="Cleanliness" size="small" />
              <RatingDisplay value={review.ratings[6]} label="Customer Service" size="small" />
              <RatingDisplay value={review.ratings[7]} label="Value for money" size="small" />
            </Stack>
          </Stack>

          {/* Footer */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="caption" color="text.secondary">
              By {review.fullname} • {new Date(review.flightdate).toLocaleString()}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ReviewCard;
