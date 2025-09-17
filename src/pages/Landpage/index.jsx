import React, { useState, useEffect } from "react";
import {
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Rating,
  useTheme,
  useMediaQuery,
  Fade,
  Zoom,
} from "@mui/material";
import {
  Close as CloseIcon,
  KeyboardArrowDown,
  People,
  ArrowForward,
  Smartphone,
  Security,
  Favorite,
  MenuBook,
  Coffee,
  Laptop,
  Headphones,
  Calculate,
  Star,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#3b82f6",
    },
    secondary: {
      main: "#8b5cf6",
    },
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default function StudentExchangeLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: <People sx={{ fontSize: 40, color: "#3b82f6" }} />,
      title: "Student Community",
      description: "Connect with fellow students in your area and campus",
    },
    {
      icon: <Security sx={{ fontSize: 40, color: "#3b82f6" }} />,
      title: "Safe Trading",
      description: "Verified student accounts and secure exchange system",
    },
    {
      icon: <Favorite sx={{ fontSize: 40, color: "#3b82f6" }} />,
      title: "Help Each Other",
      description: "Support your community by sharing what you don't need",
    },
  ];

  const categories = [
    { icon: <MenuBook />, name: "Books & Notes", color: "#3b82f6" },
    { icon: <Laptop />, name: "Electronics", color: "#8b5cf6" },
    { icon: <Coffee />, name: "Services", color: "#f59e0b" },
    { icon: <Headphones />, name: "Audio & Tech", color: "#10b981" },
    { icon: <Calculate />, name: "Study Tools", color: "#ef4444" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Computer Science Student",
      content:
        "I traded my old textbooks for a graphing calculator. This app saved me over $200!",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Business Major",
      content:
        "Found someone to help with my coding project in exchange for business plan help. Amazing community!",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Art Student",
      content:
        "Traded art supplies with other creative students. Love the sustainability aspect!",
      rating: 5,
    },
  ];

  const navItems = ["Features", "How it Works", "Testimonials"];

  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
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

        {/* Hero Section */}
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            pt: 8,
          }}
        >
          {/* Animated Background Circles */}
          <Box
            sx={{
              position: "absolute",
              top: 80,
              left: 40,
              width: 300,
              height: 300,
              background:
                "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
              borderRadius: "50%",
              animation: "pulse 3s ease-in-out infinite",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 80,
              right: 40,
              width: 400,
              height: 400,
              background:
                "radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)",
              borderRadius: "50%",
              animation: "pulse 3s ease-in-out infinite 1s",
            }}
          />

          <Container maxWidth="lg" sx={{ textAlign: "center", zIndex: 1 }}>
            <Fade in timeout={1000}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "3rem", md: "5rem" },
                  fontWeight: "bold",
                  mb: 3,
                  background:
                    "linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Trade Smart,
                <br />
                Live Better
              </Typography>
            </Fade>

            <Fade in timeout={1500}>
              <Typography
                variant="h5"
                sx={{
                  color: "grey.300",
                  mb: 4,
                  maxWidth: "800px",
                  mx: "auto",
                  lineHeight: 1.6,
                }}
              >
                The platform where students exchange items and services without
                spending money. Turn what you don't need into what you do need.
              </Typography>
            </Fade>

            <Zoom in timeout={2000}>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  flexWrap: "wrap",
                  mb: 8,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                    borderRadius: 25,
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  Start Trading Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderRadius: 25,
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    borderWidth: 2,
                    "&:hover": {
                      borderWidth: 2,
                      backgroundColor: "rgba(59, 130, 246, 0.1)",
                    },
                  }}
                >
                  Watch Demo
                </Button>
              </Box>
            </Zoom>

            {/* Scroll Indicator */}
            <Box
              sx={{
                position: "absolute",
                bottom: 32,
                left: "50%",
                transform: "translateX(-50%)",
                animation: "bounce 2s infinite",
              }}
            >
              <KeyboardArrowDown sx={{ fontSize: 32, color: "grey.400" }} />
            </Box>
          </Container>
        </Box>

        {/* Categories Section */}
        <Container maxWidth="lg" sx={{ py: 10 }}>
          <Typography
            variant="h2"
            sx={{
              textAlign: "center",
              mb: 8,
              fontWeight: "bold",
              background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Popular Categories
          </Typography>

          <Grid
            container
            spacing={3}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            {categories.map((category, index) => (
              <Grid item xs={6} md={2.4} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    bgcolor: "rgba(30, 41, 59, 0.5)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: 3,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px) scale(1.02)",
                      border: "1px solid rgba(59, 130, 246, 0.5)",
                      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
                    },
                  }}
                >
                  <CardContent sx={{ textAlign: "center", p: 3 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        bgcolor: category.color,
                        borderRadius: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                        transition: "transform 0.3s ease",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                    >
                      {React.cloneElement(category.icon, {
                        sx: { color: "white" },
                      })}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {category.name}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Features Section */}
        <Box sx={{ bgcolor: "rgba(30, 41, 59, 0.3)", py: 10 }}>
          <Container maxWidth="lg">
            <Typography
              variant="h2"
              sx={{
                textAlign: "center",
                mb: 8,
                fontWeight: "bold",
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Why Choose SwapStudy?
            </Typography>
            <Grid
              container
              spacing={2}
              style={{ display: "flex", justifyContent: "center" }}
            >
              {features.map((feature, index) => (
                <Grid item xs={12} md={2} key={index}>
                  <Card
                    sx={{
                      height: "100%",
                      bgcolor: "rgba(30, 41, 59, 0.5)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: 3,
                      transition: "all 0.5s ease",
                      "&:hover": {
                        transform: "scale(1.05)",
                        border: "1px solid rgba(59, 130, 246, 0.5)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ mb: 3 }}>{feature.icon}</Box>
                      <Typography
                        variant="h5"
                        sx={{ mb: 2, fontWeight: "bold" }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ color: "grey.300", lineHeight: 1.6 }}
                      >
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* How It Works Section */}
        <Container maxWidth="lg" sx={{ py: 10 }}>
          <Typography
            variant="h2"
            sx={{
              textAlign: "center",
              mb: 8,
              fontWeight: "bold",
              background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            How It Works
          </Typography>

          <Grid container spacing={4}>
            {[
              {
                step: "01",
                title: "Post Your Item",
                description:
                  "Upload photos and describe what you want to trade",
              },
              {
                step: "02",
                title: "Find Matches",
                description:
                  "Browse items or services you need from other students",
              },
              {
                step: "03",
                title: "Make the Trade",
                description: "Meet safely and complete your exchange",
              },
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Box sx={{ textAlign: "center" }}>
                  <Box sx={{ position: "relative", mb: 4 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        transition: "transform 0.3s ease",
                        "&:hover": { transform: "scale(1.1)" },
                        color: "white",
                      }}
                    >
                      {item.step}
                    </Box>
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{ mb: 2, fontWeight: "bold", color: "white" }}
                  >
                    {item.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: "grey.400" }}>
                    {item.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Testimonials Section */}
        <Box sx={{ bgcolor: "rgba(30, 41, 59, 0.3)", py: 10 }}>
          <Container maxWidth="lg">
            <Typography
              variant="h2"
              sx={{
                textAlign: "center",
                mb: 8,
                fontWeight: "bold",
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              What Students Say
            </Typography>

            <Box sx={{ width: "100%", maxWidth: "1200px", mx: "auto", px: 2 }}>
              <Grid container spacing={2} sx={{ justifyContent: "center" }}>
                {testimonials.map((testimonial, index) => (
                  <Grid item xs={12} sm={6} md={3} xl={3} key={index}>
                    <Card
                      sx={{
                        height: "100%",
                        minHeight: "280px", // Fixed minimum height
                        maxWidth: "280px", // Fixed maximum width
                        bgcolor: "rgba(30, 41, 59, 0.5)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: 3,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.05)",
                          border: "1px solid rgba(59, 130, 246, 0.5)",
                        },
                      }}
                    >
                      <CardContent
                        sx={{
                          p: 2,
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <Rating
                          value={testimonial.rating}
                          readOnly
                          size="small"
                          sx={{ mb: 1.5 }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            fontStyle: "italic",
                            color: "grey.300",
                            mb: 2,
                            fontSize: "0.85rem",
                            lineHeight: 1.4,
                            flex: 1, // Takes available space
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 4,
                            WebkitBoxOrient: "vertical",
                          }}
                        >
                          "{testimonial.content}"
                        </Typography>
                        <Box>
                          <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: "bold", fontSize: "0.9rem" }}
                          >
                            {testimonial.name}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "grey.400", fontSize: "0.75rem" }}
                          >
                            {testimonial.role}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Container>
        </Box>

        {/* CTA Section */}
        <Container maxWidth="md" sx={{ py: 10, textAlign: "center" }}>
          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontWeight: "bold",
              background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Ready to Start Trading?
          </Typography>
          <Typography variant="h5" sx={{ color: "grey.300", mb: 4 }}>
            Join thousands of students who are already saving money and building
            community through smart trading.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<Smartphone />}
              sx={{
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                borderRadius: 25,
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Download App
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderRadius: 25,
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                borderWidth: 2,
                "&:hover": {
                  borderWidth: 2,
                  backgroundColor: "rgba(59, 130, 246, 0.1)",
                },
              }}
            >
              Learn More
            </Button>
          </Box>
        </Container>

        {/* Custom CSS for animations */}
        <style jsx global>{`
          @keyframes pulse {
            0%,
            100% {
              opacity: 0.4;
            }
            50% {
              opacity: 0.8;
            }
          }

          @keyframes bounce {
            0%,
            20%,
            50%,
            80%,
            100% {
              transform: translateY(0) translateX(-50%);
            }
            40% {
              transform: translateY(-10px) translateX(-50%);
            }
            60% {
              transform: translateY(-5px) translateX(-50%);
            }
          }
        `}</style>
      </Box>
    </ThemeProvider>
  );
}
