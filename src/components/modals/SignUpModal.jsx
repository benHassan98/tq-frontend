import { useState } from 'react';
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
  Link,
  InputAdornment,
  Alert
} from '@mui/material';

const SignUpModal = ({ open, onClose, onSwitchToSignIn }) => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.fullname || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    fetch(import.meta.env.VITE_BASE_URL + "signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fullname: formData.fullname,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      })
    }).then(async (res) => {
      if (res.status !== 200) {
        const error = await res.json();
        setError(error);
      } else {
        handleClose();
      }
    });
  };

  const handleClose = () => {
    setFormData({
      fullname: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    setError('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    onClose();
  };

  const handleSwitchToSignIn = () => {
    handleClose();
    onSwitchToSignIn();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          Sign Up
          <IconButton onClick={handleClose} size="small">
            ×
          </IconButton>
        </Stack>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3} className="pt-2">
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Create your account to start reviewing flights.
            </Typography>

            {error && (
              <Alert severity="error" onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <TextField
              label="FullName"
              value={formData.firstName}
              onChange={(e) => handleInputChange('fullname', e.target.value)}
              required
              fullWidth
              autoComplete="given-name"
              placeholder="Enter your full name"
            />
            <TextField
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              required
              fullWidth
              autoComplete="email"
              placeholder="Enter your email"
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              required
              fullWidth
              autoComplete="new-password"
              placeholder="Create a password"
              helperText="Password must be at least 6 characters long"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              required
              fullWidth
              autoComplete="new-password"
              placeholder="Confirm your password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      size="small"
                    >
                      {showConfirmPassword ? '🙈' : '👁️'}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

          </Stack>
        </DialogContent>

        <DialogActions className="px-6 pb-6">
          <Stack spacing={2} className="w-full">
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
            >
              Create Account
            </Button>

            <Typography variant="body2" textAlign="center">
              Already have an account?{' '}
              <Link
                component="button"
                type="button"
                onClick={handleSwitchToSignIn}
                underline="hover"
              >
                Sign in here
              </Link>
            </Typography>
          </Stack>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default SignUpModal;
