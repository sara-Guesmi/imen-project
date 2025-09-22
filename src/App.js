// App.js - Updated version
import React, { createContext, useContext, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Header from "./commun/Header";
import Login from "./pages/Login";
import LandingPage from "./pages/Landpage";
import CategoriesPage from "./pages/Categories";
import Footer from "./commun/Footer";
import ProfileDashboard from "./pages/ProfileDashboard";
import { ThemeProvider } from "@emotion/react";
import { createTheme } from "@mui/material";
import "./App.css";

// Authentication Context
const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Posts Context
const PostsContext = createContext();

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error("usePosts must be used within a PostsProvider");
  }
  return context;
};

// Mock data for posts (same as before)
const initialPosts = [
  {
    id: 1,
    title: "Calculus Textbook - Brand New",
    description:
      "Never used calculus textbook, looking to trade for chemistry books or laptop accessories",
    category: "Books & Notes",
    images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300"],
    author: "Sarah Johnson",
    university: "MIT",
    location: "Cambridge, MA",
    datePosted: "2 days ago",
    wantedItems: ["Chemistry books", "Laptop stand", "Scientific calculator"],
  },
  {
    id: 2,
    title: "Gaming Headset - Excellent Condition",
    description:
      "High-quality gaming headset, barely used. Looking for textbooks or study materials",
    category: "Audio & Tech",
    images: [
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=300",
    ],
    author: "Mike Chen",
    university: "Stanford",
    location: "Palo Alto, CA",
    datePosted: "1 week ago",
    wantedItems: ["Business textbooks", "Study guides", "Coffee maker"],
  },
  {
    id: 3,
    title: 'MacBook Pro 13" - 2020',
    description:
      "Looking to trade for a gaming setup or multiple textbooks for next semester",
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300"],
    author: "Emma Davis",
    university: "Harvard",
    location: "Boston, MA",
    datePosted: "3 days ago",
    wantedItems: ["Gaming PC", "Art supplies", "Multiple textbooks"],
  },
  {
    id: 4,
    title: "Tutoring Services - Math & Physics",
    description:
      "Offering tutoring in advanced mathematics and physics. Looking for web design help",
    category: "Services",
    images: [
      "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=300",
    ],
    author: "Alex Rodriguez",
    university: "UC Berkeley",
    location: "Berkeley, CA",
    datePosted: "5 days ago",
    wantedItems: ["Web design", "Graphic design", "Programming help"],
  },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState(initialPosts);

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

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const addPost = (newPost) => {
    const post = {
      ...newPost,
      id: Date.now(),
      author: currentUser?.name || "Anonymous",
      university: currentUser?.university || "Unknown University",
      datePosted: "Just now",
      images: newPost.images || [
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300",
      ],
    };
    setPosts([post, ...posts]);
  };

  const authValue = {
    isLoggedIn,
    currentUser,
    login: handleLogin,
    logout: handleLogout,
  };

  const postsValue = {
    posts,
    addPost,
    setPosts,
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <AuthContext.Provider value={authValue}>
        <PostsContext.Provider value={postsValue}>
          <Router>
            <Box
              sx={{
                minHeight: "100vh",
                background:
                  "linear-gradient(135deg, #1e1b4b 0%, #1e3a8a 50%, #312e81 100%)",
                bgcolor: "background.default", // fallback
              }}
            >
              <Header />
              <Box component="main" sx={{ minHeight: "100vh" }}>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  {/* <Route path="/login" element={<Login />} /> */}
                  <Route path="/categories" element={<CategoriesPage />} />
                  <Route path="/profile" element={<ProfileDashboard />} />
                </Routes>
              </Box>
              <Footer />
            </Box>
          </Router>
        </PostsContext.Provider>
      </AuthContext.Provider>
    </ThemeProvider>
  );
}

export default App;
