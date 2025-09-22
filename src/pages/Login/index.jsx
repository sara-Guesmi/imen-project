import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Grid,
  Divider,
  Link,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  School,
  Facebook,
  Google,
} from "@mui/icons-material";
import { useAuth } from "../../App";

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

  const { login } = useAuth();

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
    // Simulate successful login
    login({
      name: formData.name || "John Doe",
      email: formData.email,
      university: formData.university || "Your University",
    });

    // Reset form
    setFormData({
      email: "",
      password: "",
      name: "",
      university: "",
      agreeTerms: false,
    });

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

export default LoginDialog;
