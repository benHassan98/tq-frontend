import React, { useState, useEffect, useContext } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  IconButton,
  Box,
  Avatar
} from '@mui/material';
import { Edit as EditIcon, Close as CloseIcon, CloudUpload as UploadIcon } from '@mui/icons-material';
import { UserContext } from '../context/UserContext';

const EditAirlineModal = ({ open, onClose, airline, setAirlineList }) => {
  const { user, refreshToken } = useContext(UserContext);
  const [formData, setFormData] = useState({
    name: '',
    hq: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);

  // Populate form with existing airline data when modal opens
  useEffect(() => {
    if (airline && open) {
      setFormData({
        name: airline.name || '',
        hq: airline.hq || '',
        image: null // Keep existing image unless user uploads new one
      });
      setImagePreview(airline.image || null);
    }
  }, [airline, open]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (formData.name.trim()) {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("image", formData.image);

      fetch(import.meta.env.VITE_BASE_URL + "airline", {
        method: "PUT",
        credentials: "include",
        headers: {
          "Authorization": `Bearer ${user.accessToken}`,
        },
        body: data
      })
        .then(async (res) => {
          if (res.status === 200) {
            setAirlineList(prev => [
              ...prev.map(elem => {
                return elem.id !== airline.id ? elem : {
                  ...elem,
                  name: formData.name.trim()
                }
              })
            ]);
            handleClose();
          } else {
            await refreshToken();
            handleSubmit();
          }
        });
    }
  };

  const handleClose = () => {
    onClose();
  };

  const isFormValid = () => {
    return formData.name.trim().length > 0;
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Edit Airline</Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3} className="pt-4">
          {/* Airline Name Field */}
          <TextField
            label="Airline Name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            required
            fullWidth
            placeholder="e.g., American Airlines"
            variant="outlined"
          />
          <TextField
            label="Airline HeadQuarters"
            value={formData.hq}
            onChange={(e) => handleInputChange('hq', e.target.value)}
            required
            fullWidth
            variant="outlined"
          />


          {/* Image Upload Section */}
          <Stack spacing={2}>
            <Typography variant="subtitle1" fontWeight="medium">
              Airline Logo
            </Typography>

            {/* Image Preview */}
            {imagePreview && (
              <Box className="flex justify-center">
                <Avatar
                  src={imagePreview}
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
            )}

            {/* Upload Button */}
            <Box className="flex justify-center">
              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadIcon />}
                className="min-w-fit"
              >
                {imagePreview ? 'Change Image' : 'Upload Image'}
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
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions className="px-6 pb-6">
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!isFormValid()}
          startIcon={<EditIcon />}
        >
          Update Airline
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditAirlineModal;
