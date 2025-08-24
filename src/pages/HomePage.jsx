import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Stack,
} from '@mui/material';
import AirlineCard from '../components/airlines/AirlineCard';

const HomePage = ({ airlineList }) => {
  const navigate = useNavigate();

  const handleAirlineClick = (id) => {
    navigate(`/airline/${id}`);
  };

  return (
    <Container maxWidth="lg" className="py-8">
      <Stack spacing={4}>
        {/* Header */}
        <Stack spacing={2} textAlign="center">
          <Typography variant="h4" component="h1">
            Flight Reviews
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Discover honest reviews from fellow travelers
          </Typography>
        </Stack>

        {/* Reviews Grid */}
        {airlineList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {airlineList.map((airline) => (
              <AirlineCard
                key={airline.id}
                airline={airline}
                onClick={handleAirlineClick}
              />
            ))}
          </div>
        ) : (
          <Stack spacing={2} textAlign="center" className="py-12">
            <Typography variant="h6" color="text.secondary">
              No airlines found
            </Typography>
          </Stack>
        )}


      </Stack>
    </Container>
  );
};

export default HomePage;
