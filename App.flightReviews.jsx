import { useContext, useState, useEffect } from 'react';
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
  const [newReview, setNewReview] = useState(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const { user, setUser, refreshToken } = useContext(UserContext);
  const [airlineList, setAirlineList] = useState([]);
  const [currentFilters, setCurrentFilters] = useState({
    airline: '',
    seatClass: '',
    minRating: 0,
    dateRange: { start: '', end: '' },
    sortBy: SortOption.NEWEST
  });

  useEffect(() => {
    fetch(import.meta.env.VITE_BASE_URL + "airline")
      .then(res => res.json())
      .then(res => setAirlineList([...res.data]));
  }, [isAddAirlineModalOpen]);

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
    console.log('User signed out');
    fetch(import.meta.env.VITE_BASE_URL + "signout", {
      method: "POST",
      credentials: "include",
      headers: {
        "Authorization": `Bearer ${user.accessToken}`
      }
    }).then(async (res) => {
      if (res.status === 200) {
        setUser(null);
      } else {
        await refreshToken();
        handleSignOut();
      }
    })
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
                element={<HomePage airlineList={airlineList} setAirlineList={setAirlineList} onOpenFilter={handleOpenFilter} />}
              />
              <Route
                path="/airline/:airlineId"
                element={<AirlinePage airlineList={airlineList} setAirlineList={setAirlineList} newReview={newReview} onOpenFilter={handleOpenFilter} />}
              />
              <Route
                path="*"
                element={<HomePage airlineList={airlineList} setAirlineList={setAirlineList} onOpenFilter={handleOpenFilter} />}
              />
            </Routes>

            {/* Modals */}
            <ReviewModal
              open={isReviewModalOpen}
              onClose={handleCloseReviewModal}
              onSubmit={handleSubmitReview}
              airlines={airlineList}
              setNewReview={setNewReview}
            />

            <AddAirlineModal
              open={isAddAirlineModalOpen}
              onClose={handleCloseAddAirlineModal}
              setAirlineList={setAirlineList}
            />

            <AirlineModal
              open={isAirlineModalOpen}
              onClose={handleCloseAirlineModal}
              onSubmit={handleSubmitAirline}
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
