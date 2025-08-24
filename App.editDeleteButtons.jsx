import { useContext, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";

import theme from './src/theme/theme';
import NavBar from './src/components/layout/NavBar';
import HomePage from './src/pages/HomePage';
import AirlinePage from './src/pages/AirlinePage';
import AirlineModal from './src/components/modals/AirlineModal.jsx';
import AddAirlineModal from './src/components/modals/AddAirlineModal.jsx';
import ReviewModal from './src/components/modals/ReviewModal';
import EditReviewModal from './src/components/modals/EditReviewModal';
import EditAirlineModal from './src/components/modals/EditAirlineModal';
import FilterModal from './src/components/modals/FilterModal';
import SignInModal from './src/components/modals/SignInModal';
import SignUpModal from './src/components/modals/SignUpModal';
import { SortOption } from './src/types/enums';
import { UserContext } from "./src/components/context/UserContext";

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App = () => {
  const [isAirlineModalOpen, setIsAirlineModalOpen] = useState(false);
  const [isAddAirlineModalOpen, setIsAddAirlineModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const { user, setUser } = useContext(UserContext);
  const [currentFilters, setCurrentFilters] = useState({
    airline: '',
    seatClass: '',
    minRating: 0,
    dateRange: { start: '', end: '' },
    sortBy: SortOption.NEWEST
  });

  const handleWriteReview = () => {
    setIsReviewModalOpen(true);
  };
  const handleCloseReviewModal = () => {
    setIsReviewModalOpen(false);
  };
  
  const handleAddAirlineModal = () => {
    setIsAddAirlineModalOpen(true);
  };
  const handleCloseAddAirlineModal = () => {
    setIsAddAirlineModalOpen(false);
  };

  const handleSubmitNewAirline = (airlineData) => {
    console.log('New airline submitted:', airlineData);
    // In a real app, this would save to backend
    setIsAddAirlineModalOpen(false);
  };

  const handleCloseAirlineModal = () => {
    setIsAirlineModalOpen(false);
  };

  const handleSubmitAirline = (airlineData) => {
    console.log('New airline review submitted:', airlineData);
    // In a real app, this would save to backend
  };

  const handleSubmitReview = (reviewData) => {
    console.log('New review submitted:', reviewData);
    // In a real app, this would save to backend
  };

  const handleOpenFilter = () => {
    setIsFilterModalOpen(true);
  };

  const handleCloseFilterModal = () => {
    setIsFilterModalOpen(false);
  };

  const handleApplyFilters = (filters) => {
    setCurrentFilters(filters);
    console.log('Filters applied:', filters);
    // In a real app, this would trigger data refetch with filters
  };

  const handleSignIn = () => {
    setIsSignInModalOpen(true);
  };

  const handleCloseSignInModal = () => {
    setIsSignInModalOpen(false);
  };

  const handleSignUp = () => {
    setIsSignUpModalOpen(true);
  };

  const handleCloseSignUpModal = () => {
    setIsSignUpModalOpen(false);
  };

  const handleSwitchToSignUp = () => {
    setIsSignInModalOpen(false);
    setIsSignUpModalOpen(true);
  };

  const handleSwitchToSignIn = () => {
    setIsSignUpModalOpen(false);
    setIsSignInModalOpen(true);
  };

  const handleUserSignIn = (userData) => {
    setUser(userData);
    console.log('User signed in:', userData);
    // In a real app, this would save to localStorage/sessionStorage and update global state
  };

  const handleUserSignUp = () => {
  };

  const handleSignOut = () => {
    setUser(null);
    console.log('User signed out');
    // In a real app, this would clear localStorage/sessionStorage and update global state
  };

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <div className="min-h-screen bg-gray-50">
            <NavBar
              onWriteReview={handleWriteReview}
              onAddAirline={handleAddAirlineModal}
              onSignIn={handleSignIn}
              onSignUp={handleSignUp}
              user={user}
              onSignOut={handleSignOut}
            />

            <Routes>
              <Route
                path="/"
                element={<HomePage onOpenFilter={handleOpenFilter} />}
              />
              <Route
                path="/airlines"
                element={<AirlinePage onOpenFilter={handleOpenFilter} />}
              />
              <Route
                path="/airline/:airlineCode"
                element={<AirlinePage onOpenFilter={handleOpenFilter} />}
              />
              <Route
                path="*"
                element={<HomePage onOpenFilter={handleOpenFilter} />}
              />
            </Routes>

            {/* Modals */}
            <AddAirlineModal
              open={isAddAirlineModalOpen}
              onClose={handleCloseAddAirlineModal}
              onSubmit={handleSubmitNewAirline}
            />

            <ReviewModal
              open={isReviewModalOpen}
              onClose={handleCloseReviewModal}
              onSubmit={handleSubmitReview}
            />

            <AirlineModal
              open={isAirlineModalOpen}
              onClose={handleCloseAirlineModal}
              onSubmit={handleSubmitAirline}
            />

            <FilterModal
              open={isFilterModalOpen}
              onClose={handleCloseFilterModal}
              onApply={handleApplyFilters}
              currentFilters={currentFilters}
            />

            <SignInModal
              open={isSignInModalOpen}
              onClose={handleCloseSignInModal}
              onSwitchToSignUp={handleSwitchToSignUp}
              onSignIn={handleUserSignIn}
            />

            <SignUpModal
              open={isSignUpModalOpen}
              onClose={handleCloseSignUpModal}
              onSwitchToSignIn={handleSwitchToSignIn}
              onSignUp={handleUserSignUp}
            />
          </div>
        </Router>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;