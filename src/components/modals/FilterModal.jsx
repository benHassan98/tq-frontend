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
  Slider,
  IconButton
} from '@mui/material';
import { SeatClass, SortOption } from '../../types/enums';
import { formatSeatClass } from '../../utils/formatters';

const FilterModal = ({ open, onClose, onApply, currentFilters }) => {
  const [filters, setFilters] = useState({
    airline: currentFilters.airline || '',
    seatClass: currentFilters.seatClass || '',
    minRating: currentFilters.minRating || 0,
    dateRange: currentFilters.dateRange || { start: '', end: '' },
    sortBy: currentFilters.sortBy || SortOption.NEWEST
  });

  const handleFilterChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFilters(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFilters(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = {
      airline: '',
      seatClass: '',
      minRating: 0,
      dateRange: { start: '', end: '' },
      sortBy: SortOption.NEWEST
    };
    setFilters(clearedFilters);
    onApply(clearedFilters);
    onClose();
  };

  const getSortOptionLabel = (option) => {
    switch (option) {
      case SortOption.NEWEST:
        return 'Newest';
      case SortOption.OLDEST:
        return 'Oldest';
      case SortOption.HIGHEST_RATED:
        return 'Highest Rated';
      case SortOption.LOWEST_RATED:
        return 'Lowest Rated';
      default:
        return option;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          Filter Reviews
          <IconButton onClick={onClose} size="small">
            ×
          </IconButton>
        </Stack>
      </DialogTitle>
      
      <DialogContent>
        <Stack spacing={3} className="pt-2">
          {/* Airline Filter */}
          <TextField
            label="Airline"
            value={filters.airline}
            onChange={(e) => handleFilterChange('airline', e.target.value)}
            fullWidth
            placeholder="Search by airline name..."
          />

          {/* Seat Class Filter */}
          <FormControl fullWidth>
            <InputLabel>Seat Class</InputLabel>
            <Select
              value={filters.seatClass}
              onChange={(e) => handleFilterChange('seatClass', e.target.value)}
              label="Seat Class"
            >
              <MenuItem value="">All Classes</MenuItem>
              {Object.values(SeatClass).map((seatClass) => (
                <MenuItem key={seatClass} value={seatClass}>
                  {formatSeatClass(seatClass)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Rating Filter */}
          <Stack spacing={2}>
            <Typography variant="body1">Minimum Rating</Typography>
            <Slider
              value={filters.minRating}
              onChange={(event, value) => handleFilterChange('minRating', value)}
              min={0}
              max={5}
              step={0.5}
              marks={[
                { value: 0, label: '0' },
                { value: 1, label: '1' },
                { value: 2, label: '2' },
                { value: 3, label: '3' },
                { value: 4, label: '4' },
                { value: 5, label: '5' }
              ]}
              valueLabelDisplay="auto"
            />
          </Stack>

          {/* Date Range Filter */}
          <Typography variant="body1">Flight Date Range</Typography>
          <Stack direction="row" spacing={2}>
            <TextField
              label="From Date"
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => handleFilterChange('dateRange.start', e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="To Date"
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => handleFilterChange('dateRange.end', e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Stack>

          {/* Sort Options */}
          <FormControl fullWidth>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              label="Sort By"
            >
              {Object.values(SortOption).map((option) => (
                <MenuItem key={option} value={option}>
                  {getSortOptionLabel(option)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClear} color="secondary">
          Clear Filters
        </Button>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleApply} variant="contained">
          Apply Filters
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FilterModal;