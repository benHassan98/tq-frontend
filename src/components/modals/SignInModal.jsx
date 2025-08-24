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
  IconButton,
  Link,
  InputAdornment,
  Alert
} from '@mui/material';
import { UserContext } from "../context/UserContext.jsx";

const SignInModal = ({ open, onClose, onSwitchToSignUp }) => {
  const { setUser } = useContext(UserContext);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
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

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    fetch(import.meta.env.VITE_BASE_URL + "signin", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      })
    }).then(async (res) => {
      if (res.status !== 200) {
        setError('Invalid email or password');
      } else {
        const userData = await res.json();
        setUser(userData);
        handleClose();
      }
    });
  };

  const handleClose = () => {
    setFormData({ email: '', password: '' });
    setError('');
    setShowPassword(false);
    onClose();
  };

  const handleSwitchToSignUp = () => {
    handleClose();
    onSwitchToSignUp();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          Sign In
          <IconButton onClick={handleClose} size="small">
            ×
          </IconButton>
        </Stack>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3} className="pt-2">
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Welcome back! Please sign in to your account.
            </Typography>

            {error && (
              <Alert severity="error" onClose={() => setError('')}>
                {error}
              </Alert>
            )}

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
              autoComplete="current-password"
              placeholder="Enter your password"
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
              Sign In
            </Button>

            <Typography variant="body2" textAlign="center">
              Don't have an account?{' '}
              <Link
                component="button"
                type="button"
                onClick={handleSwitchToSignUp}
                underline="hover"
              >
                Sign up here
              </Link>
            </Typography>
          </Stack>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default SignInModal;
