import React, { useState, useEffect } from "react";
import { 
  AppBar, 
  Toolbar, 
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
  Paper,
  useTheme,
  useMediaQuery,
  Fade,
  Zoom,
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
  Avatar,
  Badge,
  Menu,
  MenuItem,
  Chip,
  Tab,
  Tabs,
  CardMedia,
  CardActions,
  Fab,
  Tooltip
} from "@mui/material";
import {
  Menu as MenuIcon,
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
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  School,
  Facebook,
  Google,
  Twitter,
  Instagram,
  LinkedIn,
  GitHub,
  Notifications,
  Message,
  AccountCircle,
  ExitToApp,
  Settings,
  Add,
  Search,
  FilterList,
  LocationOn,
  Star,
  SwapHoriz,
  Dashboard,
  History,
  BookmarkBorder,
  Edit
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

// Main App Component


// Header Component
function Header({ isLoggedIn, onLogin, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [loginOpen, setLoginOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Fonctionnalités", "Comment ça marche", "Catégories", "À propos"];

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: scrollY > 50 ? "rgba(15, 23, 42, 0.95)" : "transparent",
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
              {!isLoggedIn && navItems.map((item) => (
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
              
              {isLoggedIn ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <IconButton color="inherit">
                    <Badge badgeContent={3} color="error">
                      <Notifications />
                    </Badge>
                  </IconButton>
                  <IconButton color="inherit">
                    <Badge badgeContent={2} color="error">
                      <Message />
                    </Badge>
                  </IconButton>
                  <IconButton onClick={handleProfileMenuOpen}>
                    <Avatar
                      src="/api/placeholder/32/32"
                      sx={{ width: 32, height: 32 }}
                    />
                  </IconButton>
                </Box>
              ) : (
                <>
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
                    Se connecter
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setLoginOpen(true)}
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
                    Commencer
                  </Button>
                </>
              )}
            </Box>
          ) : (
            <IconButton color="inherit" onClick={() => setIsMenuOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        sx={{ mt: 1 }}
      >
        <MenuItem onClick={handleProfileMenuClose}>
          <Person sx={{ mr: 2 }} />
          Mon profil
        </MenuItem>
        <MenuItem onClick={handleProfileMenuClose}>
          <Settings sx={{ mr: 2 }} />
          Paramètres
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => { handleProfileMenuClose(); onLogout(); }}>
          <ExitToApp sx={{ mr: 2 }} />
          Se déconnecter
        </MenuItem>
      </Menu>

      <LoginDialog open={loginOpen} onClose={() => setLoginOpen(false)} onLogin={onLogin} />
    </>
  );
}

// Login Dialog

// Landing Page


// Profile Dashboard
function ProfileDashboard({ onLogout }) {
  const [currentTab, setCurrentTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const mockUserData = {
    name: "Marie Dubois",
    email: "marie.dubois@univ-sorbonne.fr",
    university: "Sorbonne Université",
    avatar: "/api/placeholder/150/150",
    rating: 4.8,
    totalSwaps: 23,
    memberSince: "Septembre 2023",
    location: "Paris, France"
  };

  const mockItems = [
    {
      id: 1,
      title: "Livre de Mathématiques - Analyse L1",
      description: "Manuel d'analyse mathématique en excellent état",
      image: "/api/placeholder/200/150",
      category: "Livres",
      status: "Disponible",
      wantedFor: "Livre de Physique L2",
      postedDate: "Il y a 2 jours"
    },
    {
      id: 2,
      title: "Calculatrice Graphique TI-84",
      description: "Calculatrice en parfait état de marche",
      image: "/api/placeholder/200/150",
      category: "Électronique",
      status: "En échange",
      wantedFor: "Tablette graphique",
      postedDate: "Il y a 1 semaine"
    },
    {
      id: 3,
      title: "Cours de Programmation Java",
      description: "Notes complètes du cours de programmation orientée objet",
      image: "/api/placeholder/200/150",
      category: "Services",
      status: "Disponible",
      wantedFor: "Aide en Statistiques",
      postedDate: "Il y a 3 jours"
    }
  ];

  const mockRecentSwaps = [
    {
      id: 1,
      item: "Manuel de Chimie Organique",
      tradedFor: "Livre d'Histoire Moderne",
      partner: "Pierre Martin",
      date: "15 Jan 2025",
      rating: 5
    },
    {
      id: 2,
      item: "Aide en Programmation Python",
      tradedFor: "Cours particuliers d'Anglais",
      partner: "Sophie Chen",
      date: "08 Jan 2025",
      rating: 5
    }
  ];

  return (
    <Box>
      <Header isLoggedIn={true} onLogout={onLogout} />
      
      <Container maxWidth="xl" sx={{ pt: 12, pb: 6 }}>
        {/* Profile Header */}
        <Paper sx={{ p: 4, mb: 4, bgcolor: "rgba(30, 41, 59, 0.5)", backdropFilter: "blur(10px)" }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item>
              <Avatar
                src={mockUserData.avatar}
                sx={{ width: 120, height: 120 }}
              />
            </Grid>
            <Grid item xs>
              <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold" }}>
                {mockUserData.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                {mockUserData.university}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                {mockUserData.location} • Membre depuis {mockUserData.memberSince}
              </Typography>
              <Box sx={{ display: "flex", gap: 4, alignItems: "center" }}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {mockUserData.totalSwaps}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Échanges
                  </Typography>
                </Box>
                <Box sx={{ textAlign: "center" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {mockUserData.rating}
                    </Typography>
                    <Star sx={{ color: "#ffd700", fontSize: 20 }} />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Note moyenne
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                sx={{ borderRadius: 25 }}
              >
                Modifier le profil
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* Navigation Tabs */}
        <Paper sx={{ mb: 4, bgcolor: "rgba(30, 41, 59, 0.5)" }}>
          <Tabs
            value={currentTab}
            onChange={(e, newValue) => setCurrentTab(newValue)}
            sx={{ px: 2 }}
          >
            <Tab icon={<Dashboard />} label="Tableau de bord" />
            <Tab icon={<SwapHoriz />} label="Mes échanges" />
            <Tab icon={<History />} label="Historique" />
            <Tab icon={<BookmarkBorder />} label="Favoris" />
          </Tabs>
        </Paper>

        {/* Tab Content */}
        {currentTab === 0 && (
          <Grid container spacing={3}>
            {/* Quick Actions */}
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 3, mb: 3, bgcolor: "rgba(30, 41, 59, 0.5)" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                    Mes articles
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Add />}
                    sx={{
                      background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
                      borderRadius: 25,
                    }}
                  >
                    Ajouter un article
                  </Button>
                </Box>
                
                <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                  <TextField
                    placeholder="Rechercher mes articles..."
                    variant="outlined"
                    size="small"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: <Search sx={{ mr: 1, color: "text.secondary" }} />,
                    }}
                    sx={{ flexGrow: 1 }}
                  />
                  <Button variant="outlined" startIcon={<FilterList />}>
                    Filtrer
                  </Button>
                </Box>

                <Grid container spacing={2}>
                  {mockItems.map((item) => (
                    <Grid item xs={12} sm={6} lg={4} key={item.id}>
                      <Card sx={{ bgcolor: "rgba(15, 23, 42, 0.3)" }}>
                        <CardMedia
                          component="img"
                          height="150"
                          image={item.image}
                          alt={item.title}
                        />
                        <CardContent sx={{ p: 2 }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                            <Chip
                              label={item.category}
                              size="small"
                              sx={{ bgcolor: "primary.main" }}
                            />
                            <Chip
                              label={item.status}
                              size="small"
                              color={item.status === "Disponible" ? "success" : "warning"}
                            />
                          </Box>
                          <Typography variant="h6" sx={{ mb: 1, fontSize: "1rem" }}>
                            {item.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {item.description}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            Recherche: {item.wantedFor}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.postedDate}
                          </Typography>
                        </CardContent>
                        <CardActions>
                          <Button size="small">Modifier</Button>
                          <Button size="small" color="secondary">Voir les offres</Button>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} md={4}>
              {/* Recent Activity */}
              <Paper sx={{ p: 3, mb: 3, bgcolor: "rgba(30, 41, 59, 0.5)" }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                  Activité récente
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Avatar sx={{ width: 32, height: 32 }}>P</Avatar>
                    <Box>
                      <Typography variant="body2">
                        Pierre a fait une offre pour votre livre de maths
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Il y a 2 heures
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Avatar sx={{ width: 32, height: 32 }}>S</Avatar>
                    <Box>
                      <Typography variant="body2">
                        Sophie a accepté votre proposition d'échange
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Il y a 1 jour
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Paper>

              {/* Stats Card */}
              <Paper sx={{ p: 3, bgcolor: "rgba(30, 41, 59, 0.5)" }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                  Statistiques ce mois
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Vues de profil</Typography>
                    <Typography sx={{ fontWeight: "bold" }}>47</Typography>
                  </Box>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Offres reçues</Typography>
                    <Typography sx={{ fontWeight: "bold" }}>12</Typography>
                  </Box>
                  <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Échanges réalisés</Typography>
                    <Typography sx={{ fontWeight: "bold" }}>3</Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}

        {currentTab === 2 && (
          <Paper sx={{ p: 3, bgcolor: "rgba(30, 41, 59, 0.5)" }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
              Historique des échanges
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {mockRecentSwaps.map((swap) => (
                <Card key={swap.id} sx={{ bgcolor: "rgba(15, 23, 42, 0.3)" }}>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs>
                        <Typography variant="h6" sx={{ mb: 1 }}>
                          {swap.item} ↔ {swap.tradedFor}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Échangé avec {swap.partner} • {swap.date}
                        </Typography>
                      </Grid>
                      <Grid item>
                        <Rating value={swap.rating} readOnly size="small" />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Paper>
        )}
      </Container>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          background: "linear-gradient(45deg, #3b82f6, #8b5cf6)",
        }}
      >
        <Add />
      </Fab>
    </Box>
  );
}

// Footer Component
function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        py: 6,
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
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
                }}
              >
                SwapStudy
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: "grey.400", mb: 3, lineHeight: 1.6 }}>
              Permettre aux étudiants d'échanger intelligemment et de vivre mieux. 
              Rejoignez des milliers d'étudiants qui construisent une communauté durable 
              grâce aux échanges intelligents.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {[Facebook, Twitter, Instagram, LinkedIn, GitHub].map((Icon, index) => (
                <IconButton
                  key={index}
                  sx={{
                    color: "grey.400",
                    "&:hover": { color: "primary.main", transform: "scale(1.1)" },
                    transition: "all 0.2s ease",
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {[
            {
              title: "Plateforme",
              items: ["Comment ça marche", "Règles de sécurité", "Communauté", "Catégories", "App mobile"],
            },
            {
              title: "Support",
              items: ["Centre d'aide", "Nous contacter", "Signaler un problème", "FAQ", "Statut"],
            },
            {
              title: "Entreprise",
              items: ["À propos", "Carrières", "Presse", "Blog", "Partenaires"],
            },
          ].map((section, index) => (
            <Grid item xs={12} sm={6} md={2.67} key={index}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                {section.title}
              </Typography>
              {section.items.map((item) => (
                <Link
                  key={item}
                  href="#"
                  variant="body2"
                  sx={{
                    color: "grey.400",
                    display: "block",
                    mb: 1,
                    textDecoration: "none",
                    "&:hover": { color: "white", textDecoration: "underline" },
                    transition: "color 0.2s ease",
                  }}
                >
                  {item}
                </Link>
              ))}
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4, borderColor: "rgba(255, 255, 255, 0.1)" }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: "grey.400" }}>
            © 2025 SwapStudy. Tous droits réservés.
          </Typography>
          <Box sx={{ display: "flex", gap: 3 }}>
            {["Politique de confidentialité", "Conditions d'utilisation", "Politique des cookies"].map((item) => (
              <Link
                key={item}
                href="#"
                variant="body2"
                sx={{
                  color: "grey.400",
                  textDecoration: "none",
                  "&:hover": { color: "white" },
                }}
              >
                {item}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default App;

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
          Comment ça fonctionne
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              step: "01",
              title: "Publier votre article",
              description: "Téléchargez des photos et décrivez ce que vous voulez échanger",
            },
            {
              step: "02",
              title: "Trouver des correspondances",
              description: "Parcourez les articles ou services dont vous avez besoin d'autres étudiants",
            },
            {
              step: "03",
              title: "Effectuer l'échange",
              description: "Rencontrez-vous en sécurité et finalisez votre échange",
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
                    }}
                  >
                    {item.step}
                  </Box>
                </Box>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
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
            Ce que disent les étudiants
          </Typography>

          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    height: "100%",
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
                  <CardContent sx={{ p: 3 }}>
                    <Rating value={testimonial.rating} readOnly sx={{ mb: 2 }} />
                    <Typography
                      variant="body1"
                      sx={{ fontStyle: "italic", color: "grey.300", mb: 3 }}
                    >
                      "{testimonial.content}"
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {testimonial.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "grey.400" }}>
                      {testimonial.role}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>