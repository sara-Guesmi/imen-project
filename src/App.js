import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./commun/Header";
import Login from "./pages/Login";
import LandingPage from "./pages/Landpage";
import Footer from "./commun/Footer";
import ProfileDashboard from "./pages/ProfileDashboard";
import { ThemeProvider } from "@emotion/react";
import { createTheme } from "@mui/material";
import "./App.css";

function App() {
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

  return (
    <ThemeProvider theme={darkTheme}>
      <Router>
        <div className="App min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
          <Header />
          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<ProfileDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
