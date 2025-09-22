// commun/Header.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Avatar,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  People,
  AccountCircle,
  ExitToApp,
} from "@mui/icons-material";
import { useAuth } from "../../App";
import LoginDialog from "../../pages/Login";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [loginOpen, setLoginOpen] = useState(false);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, currentUser, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (item) => {
    if (
      location.pathname === "/" &&
      (item === "Features" || item === "How it Works")
    ) {
      // Smooth scroll to section on landing page
      const sectionId = item === "Features" ? "features" : "how-it-works";
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (item === "Categories") {
      navigate("/categories");
    } else {
      // Navigate to landing page first, then scroll
      navigate("/");
      setTimeout(() => {
        const sectionId = item === "Features" ? "features" : "how-it-works";
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setProfileMenuAnchor(null);
    navigate("/");
  };

  const navItems = ["Features", "How it Works", "Categories"];

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor:
            scrollY > 50 ? "rgba(15, 23, 42, 0.95)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(10px)" : "none",
          transition: "all 0.3s ease",
          boxShadow: scrollY > 50 ? 1 : 0,
        }}
      >
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <Box
              component={Link}
              to="/"
              sx={{
                width: 32,
                height: 32,
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1,
                textDecoration: "none",
              }}
            >
              <People sx={{ fontSize: 20, color: "white" }} />
            </Box>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                fontWeight: "bold",
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                backgroundClip: "text",
                color: "transparent",
                textDecoration: "none",
              }}
            >
              SwapStudy
            </Typography>
          </Box>

          {!isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
              {navItems.map((item) => (
                <Button
                  key={item}
                  color="inherit"
                  sx={{
                    "&:hover": { color: "primary.main" },
                    textTransform: "none",
                    fontSize: "1rem",
                  }}
                  onClick={() => handleNavClick(item)}
                >
                  {item}
                </Button>
              ))}

              {isLoggedIn ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <IconButton
                    onClick={(e) => setProfileMenuAnchor(e.currentTarget)}
                    sx={{ p: 0 }}
                  >
                    <Avatar
                      sx={{ width: 32, height: 32, bgcolor: "primary.main" }}
                    >
                      {currentUser?.name?.charAt(0) || "U"}
                    </Avatar>
                  </IconButton>
                  <Menu
                    anchorEl={profileMenuAnchor}
                    open={Boolean(profileMenuAnchor)}
                    onClose={() => setProfileMenuAnchor(null)}
                  >
                    <MenuItem
                      onClick={() => {
                        navigate("/profile");
                        setProfileMenuAnchor(null);
                      }}
                    >
                      <AccountCircle sx={{ mr: 1 }} /> Profile
                    </MenuItem>
                    <MenuItem onClick={handleLogout}>
                      <ExitToApp sx={{ mr: 1 }} /> Logout
                    </MenuItem>
                  </Menu>
                </Box>
              ) : (
                <Button
                  variant="outlined"
                  onClick={() => setLoginOpen(true)}
                  sx={{
                    borderRadius: 25,
                    px: 3,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "rgba(59, 130, 246, 0.1)",
                    },
                  }}
                >
                  Sign In
                </Button>
              )}
            </Box>
          ) : (
            <IconButton color="inherit" onClick={() => setIsMenuOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <IconButton onClick={() => setIsMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item) => (
              <ListItem button key={item} onClick={() => handleNavClick(item)}>
                <ListItemText primary={item} />
              </ListItem>
            ))}
            {!isLoggedIn ? (
              <>
                <ListItem>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setLoginOpen(true);
                    }}
                    sx={{ borderRadius: 25, mb: 1 }}
                  >
                    Sign In
                  </Button>
                </ListItem>
                <ListItem>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                      borderRadius: 25,
                    }}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setLoginOpen(true);
                    }}
                  >
                    Get Started
                  </Button>
                </ListItem>
              </>
            ) : (
              <>
                <ListItem
                  button
                  onClick={() => {
                    navigate("/profile");
                    setIsMenuOpen(false);
                  }}
                >
                  <ListItemText primary="Profile" />
                </ListItem>
                <ListItem
                  button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                >
                  <ListItemText primary="Logout" />
                </ListItem>
              </>
            )}
          </List>
        </Box>
      </Drawer>

      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}

export default Header;
