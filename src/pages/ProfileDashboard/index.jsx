// pages/ProfileDashboard.js (updated)
import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Avatar,
  Chip,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { useAuth, usePosts } from "../../App";

function ProfileDashboard() {
  const { currentUser, isLoggedIn } = useAuth();
  const { posts } = usePosts();
  const darkTheme = createTheme({
    palette: {
      mode: "dark",
      primary: { main: "#3b82f6" },
      secondary: { main: "#8b5cf6" },
      background: {
        default: "#0f172a",
        paper: "#1e293b",
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
  });
  // If not logged in, redirect or show login prompt
  if (!isLoggedIn || !currentUser) {
    return (
      <ThemeProvider theme={darkTheme}>
        <Container maxWidth="lg" sx={{ pt: 12, pb: 6, textAlign: "center" }}>
          <Typography variant="h4" sx={{ color: "grey.400", mb: 2 }}>
            Please log in to view your profile
          </Typography>
          <Typography variant="body1" sx={{ color: "grey.500" }}>
            You need to be logged in to access your profile dashboard.
          </Typography>
        </Container>
      </ThemeProvider>
    );
  }

  const userPosts = posts.filter((post) => post.author === currentUser.name);

  return (
    <Container maxWidth="lg" sx={{ pt: 12, pb: 6 }}>
      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: "primary.main",
              fontSize: "2rem",
              mr: 3,
            }}
          >
            {currentUser.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: "bold", mb: 1 }}>
              {currentUser.name}
            </Typography>
            <Typography variant="h6" sx={{ color: "grey.400", mb: 1 }}>
              {currentUser.university}
            </Typography>
            <Typography variant="body2" sx={{ color: "grey.500" }}>
              {currentUser.email}
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                bgcolor: "rgba(30, 41, 59, 0.5)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                textAlign: "center",
                p: 3,
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  color: "primary.main",
                  fontWeight: "bold",
                }}
              >
                {userPosts.length}
              </Typography>
              <Typography variant="h6">Active Posts</Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                bgcolor: "rgba(30, 41, 59, 0.5)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                textAlign: "center",
                p: 3,
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  color: "secondary.main",
                  fontWeight: "bold",
                }}
              >
                12
              </Typography>
              <Typography variant="h6">Successful Trades</Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                bgcolor: "rgba(30, 41, 59, 0.5)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                textAlign: "center",
                p: 3,
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  color: "#10b981",
                  fontWeight: "bold",
                }}
              >
                4.9
              </Typography>
              <Typography variant="h6">Rating</Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>

      <Typography variant="h4" sx={{ mb: 4, fontWeight: "bold" }}>
        My Posts
      </Typography>

      {userPosts.length > 0 ? (
        <Grid container spacing={3}>
          {userPosts.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Card
                sx={{
                  height: "100%",
                  bgcolor: "rgba(30, 41, 59, 0.5)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    border: "1px solid rgba(59, 130, 246, 0.5)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={post.images[0]}
                  alt={post.title}
                />
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
                    {post.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "grey.300",
                      mb: 2,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {post.description}
                  </Typography>
                  <Chip
                    label={post.category}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </CardContent>
                <CardActions>
                  <Button size="small" color="primary">
                    Edit
                  </Button>
                  <Button size="small" color="error">
                    Delete
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography variant="h6" sx={{ color: "grey.400", mb: 2 }}>
            You haven't posted anything yet
          </Typography>
          <Typography variant="body2" sx={{ color: "grey.500" }}>
            Create your first post to start trading with other students!
          </Typography>
        </Box>
      )}
    </Container>
  );
}

export default ProfileDashboard;
