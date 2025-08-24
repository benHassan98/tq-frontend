import { useState, useEffect, useContext } from 'react';
import {
  Container,
  Typography,
  Stack,
  Paper
} from '@mui/material';
import { useParams } from 'react-router-dom';
import ActionButtons from '../components/common/ActionButtons.jsx';
import ReviewCard from '../components/reviews/ReviewCard';
import AirlineCard from '../components/airlines/AirlineCard';
import RatingDisplay from '../components/common/RatingDisplay';
import EditReviewModal from '../components/modals/EditReviewModal';
import EditAirlineModal from '../components/modals/EditAirlineModal';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import { useNavigate } from 'react-router-dom';
import { UserContext } from "../components/context/UserContext.jsx";

const AirlinePage = ({ airlineList, setAirlineList, newReview }) => {
  const { airlineId } = useParams();
  const [airlineReviews, setAirlineReviews] = useState([]);
  const [selectedAirline, setSelectedAirline] = useState({});
  const navigate = useNavigate();
  const [isEditReviewModalOpen, setIsEditReviewModalOpen] = useState(false);
  const [isEditAirlineModalOpen, setIsEditAirlineModalOpen] = useState(false);
  const [isDeleteReviewConfirmationOpen, setIsDeleteReviewConfirmationOpen] = useState(false);
  const [isDeleteAirlineConfirmationOpen, setIsDeleteAirlineConfirmationOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [airlineToEdit, setAirlineToEdit] = useState(null);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [airlineToDelete, setAirlineToDelete] = useState(null);
  const { user, refreshToken } = useContext(UserContext);

  useEffect(() => {
    if (airlineId) {
      fetch(import.meta.env.VITE_BASE_URL + "airline/" + airlineId)
        .then(res => res.json())
        .then(res => setSelectedAirline({
          ...res.data
        }));
      fetch(import.meta.env.VITE_BASE_URL + "review/" + airlineId)
        .then(res => res.json())
        .then(res => setAirlineReviews([...res.data]));
    }
  }, [isEditAirlineModalOpen, isEditReviewModalOpen, isDeleteAirlineConfirmationOpen, isDeleteReviewConfirmationOpen, newReview]);


  const handleAirlineClick = (id) => {
    navigate(`/airline/${id}`);
  };


  const handleEditReview = (review) => {
    setSelectedReview(review);
    setIsEditReviewModalOpen(true);
  };

  const handleDeleteReview = (review) => {
    setReviewToDelete(review);
    setIsDeleteReviewConfirmationOpen(true);
  };

  const handleEditAirline = (airline) => {
    setAirlineToEdit(airline);
    setIsEditAirlineModalOpen(true);
  };

  const handleDeleteAirline = (airline) => {
    console.log("Click", airline);
    setAirlineToDelete(airline);
    setIsDeleteAirlineConfirmationOpen(true);
  };

  const handleConfirmDeleteReview = (review) => {
    console.log('Confirmed delete review:', review);
    fetch(import.meta.env.VITE_BASE_URL + "review", {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${user.accessToken}`
      },
      body: JSON.stringify({
        id: review.id
      })
    }).then(async (res) => {
      if (res.status === 200) {
        setIsDeleteReviewConfirmationOpen(false);
        setReviewToDelete(null);
        navigate("/");
      } else {
        await refreshToken();
        handleConfirmDeleteReview();
      }
    });

  };

  const handleConfirmDeleteAirline = (airline) => {
    console.log('Confirmed delete airline:', airline);
    fetch(import.meta.env.VITE_BASE_URL + "airline", {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${user.accessToken}`
      },
      body: JSON.stringify({
        id: airline.id
      })
    }).then(async (res) => {
      if (res.status === 200) {
        setIsDeleteAirlineConfirmationOpen(false);
        setAirlineToDelete(null);
      } else {
        await refreshToken();
        handleConfirmDeleteAirline();
      }
    });

  };

  const handleCloseDeleteReviewConfirmation = () => {
    setIsDeleteReviewConfirmationOpen(false);
    setReviewToDelete(null);
  };

  const handleCloseDeleteAirlineConfirmation = () => {
    setIsDeleteAirlineConfirmationOpen(false);
    setAirlineToDelete(null);
  };

  const handleCloseEditReviewModal = () => {
    setIsEditReviewModalOpen(false);
    setSelectedReview(null);
  };

  const handleSubmitEditReview = (updatedReview) => {
    console.log('Updated review:', updatedReview);
    // In a real app, this would update the review in the backend
    setIsEditReviewModalOpen(false);
    setSelectedReview(null);
  };

  const handleCloseEditAirlineModal = () => {
    setIsEditAirlineModalOpen(false);
    setAirlineToEdit(null);
  };

  return (
    <Container maxWidth="lg" className="py-8">
      <Stack spacing={4}>
        {/* Airline Header */}
        {selectedAirline && (
          <Paper className="p-6">
            <Stack direction="row" spacing={1} alignItems="center">
              {user && (user.role === "ROLE_ADMIN") &&
                <ActionButtons
                  onEdit={handleEditAirline}
                  onDelete={handleDeleteAirline}
                  editTooltip="Edit Airline"
                  deleteTooltip="Delete Airline"
                />
              }
            </Stack>
            <Stack spacing={3} textAlign="center">
              <Typography variant="h4" component="h1">
                {selectedAirline.name}
              </Typography>
              <Typography variant="h6" color="text.secondary">
                {selectedAirline.id}
              </Typography>
              <Stack direction="row" justifyContent="center" spacing={4}>
                <Stack alignItems="center">
                  <RatingDisplay
                    value={selectedAirline.rating || 0}
                    showValue={true}
                    size="large"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Average Rating
                  </Typography>
                </Stack>
                <Stack alignItems="center">
                  <Typography variant="h5">
                    {airlineReviews.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Reviews
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </Paper>
        )}

        {/* Reviews Grid */}
        {airlineReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {airlineReviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                airline={selectedAirline}
                onEdit={handleEditReview}
                onDelete={handleDeleteReview}
              />
            ))}
          </div>
        ) : (
          <Stack spacing={2} textAlign="center" className="py-12">
            <Typography variant="h6" color="text.secondary">
              No reviews found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search terms or filters
            </Typography>
          </Stack>
        )}


        {/* Edit Modals */}
        <EditReviewModal
          open={isEditReviewModalOpen}
          onClose={handleCloseEditReviewModal}
          onSubmit={handleSubmitEditReview}
          review={selectedReview}
          airlines={airlineList}
        />

        <EditAirlineModal
          open={isEditAirlineModalOpen}
          onClose={handleCloseEditAirlineModal}
          airline={selectedAirline}
          setAirlineList={setAirlineList}
        />

        {/* Delete Confirmation Dialogs */}
        <ConfirmationDialog
          open={isDeleteReviewConfirmationOpen}
          onClose={handleCloseDeleteReviewConfirmation}
          onConfirm={handleConfirmDeleteReview}
          title="Delete Review"
          message="Are you sure you want to delete this review? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          confirmColor="error"
          item={reviewToDelete}
        />

        <ConfirmationDialog
          open={isDeleteAirlineConfirmationOpen}
          onClose={handleCloseDeleteAirlineConfirmation}
          onConfirm={handleConfirmDeleteAirline}
          title="Delete Airline"
          message="Are you sure you want to delete this airline? This will also delete all associated reviews and cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          confirmColor="error"
          item={selectedAirline}
        />
      </Stack>
    </Container>
  );
};

export default AirlinePage;
