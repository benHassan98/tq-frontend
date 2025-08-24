import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardActionArea, Typography, Stack, Box, Avatar } from '@mui/material';
import RatingDisplay from '../common/RatingDisplay';
import ActionButtons from '../common/ActionButtons';

const AirlineCard = ({ airline, onClick, onEdit, onDelete }) => {
  const [image, setImage] = useState(null);
  const handleCardClick = (e) => {
    // Prevent card click when action buttons are clicked
    if (e.target.closest('.action-buttons')) {
      e.stopPropagation();
      return;
    }
    onClick(airline.id);
  };

  useEffect(() => {
    fetch(import.meta.env.VITE_BASE_URL + "airline/image/" + airline.id)
      .then(async (res) => {
        const byteData = await res.bytes();
        const imageBlob = new Blob([byteData]);
        const imageUrl = URL.createObjectURL(imageBlob);
        setImage(imageUrl);
      });


  }, []);


  return (
    <Card className="h-full relative">
      <CardActionArea onClick={handleCardClick} className="h-full">
        <CardContent>
          <Stack spacing={2} alignItems="center" textAlign="center">
            <Box className="flex justify-center">
              <Avatar
                src={image}
                alt="Airline logo preview"
                sx={{
                  width: 120,
                  height: 120,
                  border: '2px solid',
                  borderColor: 'grey.300'
                }}
                variant="rounded"
              />
            </Box>
            <Typography variant="h6" component="h3">
              {airline.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {`HeadQuarters: ${airline.hq}`}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {airline.id}
            </Typography>
            <RatingDisplay
              value={airline.rating}
              showValue={true}
              size="medium"
            />
          </Stack>
        </CardContent>
      </CardActionArea>

      {/* Action Buttons */}
      {(onEdit || onDelete) && (
        <Box
          className="action-buttons absolute top-2 right-2 bg-white/90 rounded-lg p-1"
          onClick={(e) => e.stopPropagation()}
        >
          <ActionButtons
            onEdit={onEdit ? () => onEdit(airline) : null}
            onDelete={onDelete ? () => onDelete(airline) : null}
            editTooltip="Edit Airline"
            deleteTooltip="Delete Airline"
          />
        </Box>
      )}
    </Card>
  );
};

export default AirlineCard;
