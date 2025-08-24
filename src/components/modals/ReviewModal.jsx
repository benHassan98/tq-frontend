import React, { useState, useContext } from 'react';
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
  IconButton,
  Box
} from '@mui/material';
import { Rating } from '@mui/material';
import { CloudUpload as UploadIcon } from '@mui/icons-material';
import { UserContext } from "../context/UserContext.jsx";

const ReviewModal = ({ open, onClose, airlines, setNewReview }) => {
  const ratings = ["Service", "Food", "Legroom", "Comfort", "Entertainment", "Cleanliness", "Customer Service", "Value for money"];
  const { user, refreshToken } = useContext(UserContext);
  const [formData, setFormData] = useState({
    airlineId: "",
    review: "",
    rating: 0,
    ratings: new Array(8).fill(0),
    from: "",
    to: "",
    flightDate: "",
    image: null,
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRatingChange = (value) => {
    setFormData(prev => {
      return {
        ...prev,
        rating: value
      };
    });
  };

  const handleRatingsChange = (ratingId, value) => {
    setFormData(prev => {
      prev.ratings[ratingId] = value;
      return {
        ...prev
      };
    });
  };
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
    }
  };
  const handleSubmit = () => {
    const data = new FormData();
    data.append("airlineId", formData.airlineId);
    data.append("accountEmail", user.email);
    data.append("review", formData.review);
    data.append("rating", formData.rating);
    data.append("from", formData.from);
    data.append("to", formData.to);
    data.append("flightDate", formData.flightDate);
    data.append("receipt_image", formData.image);
    formData.ratings.forEach((rating, i) => {
      data.append(`ratings[${i}]`, rating);
    });
    fetch(import.meta.env.VITE_BASE_URL + "review", {
      method: "POST",
      credentials: "include",
      headers: {
        "Authorization": `Bearer ${user.accessToken}`,
      },
      body: data
    })
      .then(async (res) => {
        if (res.status === 200) {
          setNewReview(prev => !prev);
          onClose();
          // Reset form
          setFormData({
            airlineId: "",
            review: "",
            rating: 0,
            ratings: new Array(8).fill(0),
            from: "",
            to: "",
            flightDate: "",
            image: null
          });
        } else {
          await refreshToken();
          handleSubmit();
        }
      });
  };

  const isFormValid = () => {
    return formData.airlineId &&
      formData.review &&
      formData.from &&
      formData.to &&
      formData.flightDate;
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
            <FormControl fullWidth>
              <InputLabel>Airline Name</InputLabel>
              <Select
                value={formData.airlineId}
                onChange={(e) => handleInputChange("airlineId", e.target.value)}
                label="Airline Name"
              >
                {airlines.map((airline) => (
                  <MenuItem key={airline.id} value={airline.id}>
                    {airline.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Stack direction="row" spacing={2}>
            <TextField
              label="Departure Airport"
              value={formData.from}
              onChange={(e) => handleInputChange('from', e.target.value)}
              required
              fullWidth
              placeholder="e.g., JFK"
            />
            <TextField
              label="Arrival Airport"
              value={formData.to}
              onChange={(e) => handleInputChange('to', e.target.value)}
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
          </Stack>
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Typography className="min-w-32 capitalize">
                Overall Rating
              </Typography>
              <Rating
                value={formData.rating}
                onChange={(event, newValue) => handleRatingChange(newValue)}
                size="large"
              />
            </Stack>
          </Stack>

          {/* Ratings */}
          <Typography variant="h6">Ratings</Typography>

          <Stack spacing={2}>
            {ratings.map((name, id) => (
              <Stack key={id} direction="row" alignItems="center" spacing={2}>
                <Typography className="min-w-32 capitalize">
                  {name}
                </Typography>
                <Rating
                  value={formData.ratings[id]}
                  onChange={(event, newValue) => handleRatingsChange(id, newValue)}
                  size="large"
                />
              </Stack>
            ))}
          </Stack>

          {/* Review Content */}
          <Typography variant="h6">Your Review</Typography>
          <TextField
            label="Review Content"
            value={formData.review}
            onChange={(e) => handleInputChange('review', e.target.value)}
            required
            fullWidth
            multiline
            rows={4}
            placeholder="Share details about your flight experience..."
          />
        </Stack>
        <Typography className="min-w-32 capitalize">
          Reciept Image
        </Typography>
        <Box className="flex justify-center">
          <Button
            variant="outlined"
            component="label"
            startIcon={<UploadIcon />}
            className="min-w-fit"
          >
            {'Upload Image'}
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </Button>
        </Box>
        <Typography variant="caption" color="text.secondary" className="text-center">
          Supported formats: JPG, PNG, GIF (Max 5MB)
        </Typography>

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

export default ReviewModal;
