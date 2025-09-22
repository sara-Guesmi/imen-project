import React, { useState, useEffect } from "react";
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
  Chip,
  Avatar,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Add, LocationOn, Close as CloseIcon } from "@mui/icons-material";
import { useAuth, usePosts } from "../../App";

function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addPostOpen, setAddPostOpen] = useState(false);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const { isLoggedIn } = useAuth();
  const { posts, addPost } = usePosts();

  const categories = [
    "All",
    "Books & Notes",
    "Electronics",
    "Audio & Tech",
    "Services",
    "Study Tools",
  ];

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
      color: "black",
    },
  });
  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(
        posts.filter((post) => post.category === selectedCategory)
      );
    }
  }, [selectedCategory, posts]);

  return (
    <ThemeProvider theme={darkTheme}>
      <Container maxWidth="lg" sx={{ pt: 12, pb: 6 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Browse Posts
          </Typography>

          {isLoggedIn && (
            <Fab
              color="primary"
              onClick={() => setAddPostOpen(true)}
              sx={{
                background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                "&:hover": {
                  background: "linear-gradient(45deg, #2563eb, #7c3aed)",
                },
              }}
            >
              <Add />
            </Fab>
          )}
        </Box>

        {/* Category Filter */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                onClick={() => setSelectedCategory(category)}
                color={selectedCategory === category ? "primary" : "default"}
                variant={selectedCategory === category ? "filled" : "outlined"}
                sx={{
                  transition: "all 0.3s ease",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Posts Grid */}
        <Grid container spacing={3}>
          {filteredPosts.map((post) => (
            <Grid item xs={12} sm={6} key={post.id}>
              <Card
                sx={{
                  height: "100%",
                  width: "100%",
                  maxWidth: "100%",
                  bgcolor: "rgba(30, 41, 59, 0.5)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    border: "1px solid rgba(59, 130, 246, 0.5)",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={
                    post.images && post.images.length > 0
                      ? post.images[0]
                      : "https://via.placeholder.com/400x200/1e293b/64748b?text=No+Image"
                  }
                  alt={post.title}
                  sx={{ objectFit: "cover" }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", lineHeight: 1.2 }}
                    >
                      {post.title}
                    </Typography>
                    <Chip
                      label={post.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Box>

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

                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        mr: 1,
                        bgcolor: "primary.main",
                      }}
                    >
                      {post.author.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                        {post.author}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ display: "block", color: "grey.400" }}
                      >
                        {post.university}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <LocationOn
                      sx={{ fontSize: 16, color: "grey.400", mr: 0.5 }}
                    />
                    <Typography variant="caption" sx={{ color: "grey.400" }}>
                      {post.location}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography
                      variant="caption"
                      sx={{ color: "grey.400", mb: 1, display: "block" }}
                    >
                      Looking for:
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {post.wantedItems.slice(0, 2).map((item, idx) => (
                        <Chip
                          key={idx}
                          label={item}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: "0.7rem" }}
                        />
                      ))}
                      {post.wantedItems.length > 2 && (
                        <Chip
                          label={`+${post.wantedItems.length - 2} more`}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: "0.7rem" }}
                        />
                      )}
                    </Box>
                  </Box>

                  <Typography variant="caption" sx={{ color: "grey.500" }}>
                    {post.datePosted}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    variant="contained"
                    fullWidth
                    sx={{
                      background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                      "&:hover": {
                        background: "linear-gradient(45deg, #2563eb, #7c3aed)",
                      },
                    }}
                  >
                    Contact Trader
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredPosts.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" sx={{ color: "grey.400", mb: 2 }}>
              No posts found in this category
            </Typography>
            <Typography variant="body2" sx={{ color: "grey.500" }}>
              Be the first to post something in {selectedCategory}!
            </Typography>
          </Box>
        )}

        <AddPostDialog
          open={addPostOpen}
          onClose={() => setAddPostOpen(false)}
          onAddPost={addPost}
        />
      </Container>
    </ThemeProvider>
  );
}

function AddPostDialog({ open, onClose, onAddPost }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    wantedItems: [""],
    images: [],
  });

  const categories = [
    "Books & Notes",
    "Electronics",
    "Audio & Tech",
    "Services",
    "Study Tools",
  ];

  // Default image URL - you can customize this
  const getDefaultImage = (category) => {
    const defaultImages = {
      "Books & Notes":
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop&crop=center",
      Electronics:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=200&fit=crop&crop=center",
      "Audio & Tech":
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=200&fit=crop&crop=center",
      Services:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=200&fit=crop&crop=center",
      "Study Tools":
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop&crop=center",
    };

    return (
      defaultImages[category] ||
      "https://via.placeholder.com/400x200/1e293b/64748b?text=Trade+Item"
    );
  };

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
  };

  const handleWantedItemChange = (index, value) => {
    const newWantedItems = [...formData.wantedItems];
    newWantedItems[index] = value;
    setFormData({
      ...formData,
      wantedItems: newWantedItems,
    });
  };

  const addWantedItem = () => {
    setFormData({
      ...formData,
      wantedItems: [...formData.wantedItems, ""],
    });
  };

  const removeWantedItem = (index) => {
    const newWantedItems = formData.wantedItems.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      wantedItems: newWantedItems,
    });
  };

  const handleSubmit = () => {
    const post = {
      ...formData,
      wantedItems: formData.wantedItems.filter((item) => item.trim() !== ""),
      // Add default image if no images are provided
      images:
        formData.images.length > 0
          ? formData.images
          : [getDefaultImage(formData.category)],
    };
    onAddPost(post);
    setFormData({
      title: "",
      description: "",
      category: "",
      location: "",
      wantedItems: [""],
      images: [],
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          Create New Post
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Share what you want to trade with fellow students
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 2 }}>
          <TextField
            fullWidth
            label="Title"
            value={formData.title}
            onChange={handleInputChange("title")}
            placeholder="What are you offering?"
          />

          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={formData.description}
            onChange={handleInputChange("description")}
            placeholder="Describe your item and its condition"
          />

          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={formData.category}
              onChange={handleInputChange("category")}
              label="Category"
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Location"
            value={formData.location}
            onChange={handleInputChange("location")}
            placeholder="Where can the trade happen?"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOn />
                </InputAdornment>
              ),
            }}
          />

          <Box>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: "bold" }}>
              What are you looking for?
            </Typography>
            {formData.wantedItems.map((item, index) => (
              <Box key={index} sx={{ display: "flex", gap: 1, mb: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  value={item}
                  onChange={(e) =>
                    handleWantedItemChange(index, e.target.value)
                  }
                  placeholder="Item or service you want"
                />
                {formData.wantedItems.length > 1 && (
                  <IconButton onClick={() => removeWantedItem(index)}>
                    <CloseIcon />
                  </IconButton>
                )}
              </Box>
            ))}
            <Button startIcon={<Add />} onClick={addWantedItem} sx={{ mt: 1 }}>
              Add Another Item
            </Button>
          </Box>

          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              💡 Don't worry about images - we'll add a beautiful default image
              based on your category!
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!formData.title || !formData.category}
          sx={{
            background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
            "&:hover": {
              background: "linear-gradient(45deg, #2563eb, #7c3aed)",
            },
          }}
        >
          Post Trade
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CategoriesPage;
