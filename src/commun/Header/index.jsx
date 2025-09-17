import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Link,
  Checkbox,
  FormControlLabel,
  InputAdornment,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  People,
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  School,
  Facebook,
  Google,
} from "@mui/icons-material";

// Header Component
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [loginOpen, setLoginOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Features", "How it Works", "Categories", "About"];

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
              sx={{
                width: 32,
                height: 32,
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mr: 1,
              }}
            >
              <People sx={{ fontSize: 20, color: "white" }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                backgroundClip: "text",
                color: "transparent",
                cursor: "pointer",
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
                >
                  {item}
                </Button>
              ))}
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
              <Button
                variant="contained"
                sx={{
                  background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                  borderRadius: 25,
                  px: 3,
                  textTransform: "none",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Get Started
              </Button>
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
              <ListItem button key={item}>
                <ListItemText primary={item} />
              </ListItem>
            ))}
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
              >
                Get Started
              </Button>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}

export default Header;

function LoginDialog({ open, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    university: "",
    agreeTerms: false,
  });

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    });
  };

  const handleSubmit = () => {
    // Handle login/signup logic here
    console.log("Form submitted:", formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ textAlign: "center", pb: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
          {isSignUp ? "Join SwapStudy" : "Welcome Back"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {isSignUp
            ? "Create your account and start trading with fellow students"
            : "Sign in to your account to continue trading"}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {/* Social Login Buttons */}
        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Google />}
                sx={{ borderRadius: 2, py: 1 }}
              >
                Google
              </Button>
            </Grid>
            <Grid item xs={6}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Facebook />}
                sx={{ borderRadius: 2, py: 1 }}
              >
                Facebook
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary">
            OR
          </Typography>
        </Divider>

        {/* Form Fields */}
        <Box
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          {isSignUp && (
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              value={formData.name}
              onChange={handleInputChange("name")}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person />
                  </InputAdornment>
                ),
              }}
            />
          )}

          <TextField
            fullWidth
            label="Email Address"
            type="email"
            variant="outlined"
            value={formData.email}
            onChange={handleInputChange("email")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email />
                </InputAdornment>
              ),
            }}
          />

          {isSignUp && (
            <TextField
              fullWidth
              label="University"
              variant="outlined"
              value={formData.university}
              onChange={handleInputChange("university")}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <School />
                  </InputAdornment>
                ),
              }}
            />
          )}

          <TextField
            fullWidth
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            value={formData.password}
            onChange={handleInputChange("password")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {isSignUp && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.agreeTerms}
                  onChange={handleInputChange("agreeTerms")}
                  color="primary"
                />
              }
              label={
                <Typography variant="body2">
                  I agree to the{" "}
                  <Link href="#" color="primary">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" color="primary">
                    Privacy Policy
                  </Link>
                </Typography>
              }
            />
          )}
        </Box>

        {!isSignUp && (
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Link href="#" variant="body2" color="primary">
              Forgot Password?
            </Link>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ flexDirection: "column", gap: 2, p: 3 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={handleSubmit}
          sx={{
            background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
            borderRadius: 2,
            py: 1.5,
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          {isSignUp ? "Create Account" : "Sign In"}
        </Button>

        <Typography variant="body2" color="text.secondary" textAlign="center">
          {isSignUp ? "Already have an account? " : "Don't have an account? "}
          <Link
            href="#"
            color="primary"
            onClick={(e) => {
              e.preventDefault();
              setIsSignUp(!isSignUp);
            }}
            sx={{ cursor: "pointer" }}
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </Link>
        </Typography>
      </DialogActions>
    </Dialog>
  );
}
