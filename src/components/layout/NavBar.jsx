import React from 'react';
import { AppBar, Toolbar, Typography, Button, Stack, Avatar, IconButton, Menu, MenuItem } from '@mui/material';
import { Link } from 'react-router-dom';

const NavBar = ({ onWriteReview, onAddAirline, onSignIn, onSignUp, user, onSignOut }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSignOut = () => {
    handleMenuClose();
    onSignOut();
  };
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" className="flex-grow">
          Flight Reviews
        </Typography>

        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            color="inherit"
            component={Link}
            to="/"
            className="text-white hover:bg-white/10"
          >
            Home
          </Button>
          {user && user.role === "ROLE_ADMIN" &&
            <Button
              variant="outlined"
              color="inherit"
              onClick={onAddAirline}
              className="text-white border-white hover:bg-white/10"
            >
              Add Airline
            </Button>
          }

          <Button
            variant="outlined"
            color="inherit"
            onClick={onWriteReview}
            className="text-white border-white hover:bg-white/10"
          >
            Write Review
          </Button>
          {user ? (
            <>
              <IconButton
                onClick={handleMenuOpen}
                size="small"
                className="ml-2"
              >
                {user.fullname}
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
              >
                <MenuItem disabled>
                  <Stack>
                    <Typography variant="body2" fontWeight="medium">
                      {user.fullname}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Stack>
                </MenuItem>
                <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
              </Menu>
            </>
          ) : (
            <Stack direction="row" spacing={1}>
              <Button
                color="inherit"
                onClick={onSignIn}
                className="text-white hover:bg-white/10"
              >
                Sign In
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={onSignUp}
                className="ml-2"
              >
                Sign Up
              </Button>
            </Stack>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
