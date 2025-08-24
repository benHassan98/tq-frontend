import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  IconButton
} from '@mui/material';
import { Rating } from '@mui/material';
import { SeatClass } from '../../types/enums';
import { formatSeatClass } from '../../utils/formatters';

const AirlineModal = ({ open, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    airlineName: '',
    flightNumber: '',
    route: {
      departure: '',
      arrival: ''
    },
    flightDate: '',
    seatClass: SeatClass.ECONOMY,
    aircraftType: '',
    ratings: {
      overall: 0,
      service: 0,
      food: 0,
      entertainment: 0,
      comfort: 0,
      value: 0
    },
    title: '',
    content: '',
    wouldRecommend: true
  });

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleRatingChange = (ratingType, value) => {
    setFormData(prev => ({
      ...prev,
      ratings: {
        ...prev.ratings,
        [ratingType]: value
      }
    }));
  };

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      reviewerName: 'Anonymous User', // This would come from auth in real app
      reviewDate: new Date().toISOString()
    });
    onClose();
    // Reset form
    setFormData({
      airlineName: '',
      flightNumber: '',
      route: { departure: '', arrival: '' },
      flightDate: '',
      seatClass: SeatClass.ECONOMY,
      aircraftType: '',
      ratings: {
        overall: 0,
        service: 0,
        food: 0,
        entertainment: 0,
        comfort: 0,
        value: 0
      },
      title: '',
      content: '',
      wouldRecommend: true
    });
  };

  const isFormValid = () => {
    return formData.airlineName &&
      formData.flightNumber &&
      formData.route.departure &&
      formData.route.arrival &&
      formData.title &&
      formData.content &&
      formData.ratings.overall > 0;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          Write a Review
          <IconButton onClick={onClose} size="small">
            ×
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3} className="pt-2">
          {/* Flight Details */}
          <Typography variant="h6">Flight Details</Typography>

          <Stack direction="row" spacing={2}>
            <TextField
              label="Airline Name"
              value={formData.airlineName}
              onChange={(e) => handleInputChange('airlineName', e.target.value)}
              required
              fullWidth
            />
            <TextField
              label="Flight Number"
              value={formData.flightNumber}
              onChange={(e) => handleInputChange('flightNumber', e.target.value)}
              required
              fullWidth
            />
          </Stack>

          <Stack direction="row" spacing={2}>
            <TextField
              label="Departure Airport"
              value={formData.route.departure}
              onChange={(e) => handleInputChange('route.departure', e.target.value)}
              required
              fullWidth
              placeholder="e.g., JFK"
            />
            <TextField
              label="Arrival Airport"
              value={formData.route.arrival}
              onChange={(e) => handleInputChange('route.arrival', e.target.value)}
              required
              fullWidth
              placeholder="e.g., LAX"
            />
          </Stack>

          <Stack direction="row" spacing={2}>
            <TextField
              label="Flight Date"
              type="date"
              value={formData.flightDate}
              onChange={(e) => handleInputChange('flightDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Seat Class</InputLabel>
              <Select
                value={formData.seatClass}
                onChange={(e) => handleInputChange('seatClass', e.target.value)}
                label="Seat Class"
              >
                {Object.values(SeatClass).map((seatClass) => (
                  <MenuItem key={seatClass} value={seatClass}>
                    {formatSeatClass(seatClass)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <TextField
            label="Aircraft Type"
            value={formData.aircraftType}
            onChange={(e) => handleInputChange('aircraftType', e.target.value)}
            fullWidth
            placeholder="e.g., Boeing 777-300ER"
          />

          {/* Ratings */}
          <Typography variant="h6">Ratings</Typography>

          <Stack spacing={2}>
            {Object.entries(formData.ratings).map(([ratingType, value]) => (
              <Stack key={ratingType} direction="row" alignItems="center" spacing={2}>
                <Typography className="min-w-32 capitalize">
                  {ratingType === 'value' ? 'Value for Money' : ratingType}:
                </Typography>
                <Rating
                  value={value}
                  onChange={(event, newValue) => handleRatingChange(ratingType, newValue)}
                  size="large"
                />
                <Typography variant="body2" color="text.secondary" className="min-w-8">
                  {value > 0 ? value.toFixed(1) : ''}
                </Typography>
              </Stack>
            ))}
          </Stack>

          {/* Review Content */}
          <Typography variant="h6">Your Review</Typography>

          <TextField
            label="Review Title"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            required
            fullWidth
            placeholder="Summarize your experience"
          />

          <TextField
            label="Review Content"
            value={formData.content}
            onChange={(e) => handleInputChange('content', e.target.value)}
            required
            fullWidth
            multiline
            rows={4}
            placeholder="Share details about your flight experience..."
          />

          <FormControlLabel
            control={
              <Switch
                checked={formData.wouldRecommend}
                onChange={(e) => handleInputChange('wouldRecommend', e.target.checked)}
              />
            }
            label="Would you recommend this airline?"
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!isFormValid()}
        >
          Submit Review
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AirlineModal;
