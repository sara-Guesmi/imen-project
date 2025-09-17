import React, { useState } from "react";
import {
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  Rating,
  Paper,
  TextField,
  Avatar,
  Chip,
  Tab,
  Tabs,
  CardMedia,
  CardActions,
  Fab,
} from "@mui/material";
import {
  Add,
  Search,
  FilterList,
  LocationOn,
  Star,
  SwapHoriz,
  Dashboard,
  History,
  BookmarkBorder,
  Edit,
} from "@mui/icons-material";
import Header from "../../commun/Header";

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
    location: "Paris, France",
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
      postedDate: "Il y a 2 jours",
    },
    {
      id: 2,
      title: "Calculatrice Graphique TI-84",
      description: "Calculatrice en parfait état de marche",
      image: "/api/placeholder/200/150",
      category: "Électronique",
      status: "En échange",
      wantedFor: "Tablette graphique",
      postedDate: "Il y a 1 semaine",
    },
    {
      id: 3,
      title: "Cours de Programmation Java",
      description: "Notes complètes du cours de programmation orientée objet",
      image: "/api/placeholder/200/150",
      category: "Services",
      status: "Disponible",
      wantedFor: "Aide en Statistiques",
      postedDate: "Il y a 3 jours",
    },
  ];

  const mockRecentSwaps = [
    {
      id: 1,
      item: "Manuel de Chimie Organique",
      tradedFor: "Livre d'Histoire Moderne",
      partner: "Pierre Martin",
      date: "15 Jan 2025",
      rating: 5,
    },
    {
      id: 2,
      item: "Aide en Programmation Python",
      tradedFor: "Cours particuliers d'Anglais",
      partner: "Sophie Chen",
      date: "08 Jan 2025",
      rating: 5,
    },
  ];

  return (
    <Box>
      <Header isLoggedIn={true} onLogout={onLogout} />

      <Container maxWidth="xl" sx={{ pt: 12, pb: 6 }}>
        {/* Profile Header */}
        <Paper
          sx={{
            p: 4,
            mb: 4,
            bgcolor: "rgba(30, 41, 59, 0.5)",
            backdropFilter: "blur(10px)",
          }}
        >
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
                {mockUserData.location} • Membre depuis{" "}
                {mockUserData.memberSince}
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
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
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
                      startAdornment: (
                        <Search sx={{ mr: 1, color: "text.secondary" }} />
                      ),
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
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              mb: 1,
                            }}
                          >
                            <Chip
                              label={item.category}
                              size="small"
                              sx={{ bgcolor: "primary.main" }}
                            />
                            <Chip
                              label={item.status}
                              size="small"
                              color={
                                item.status === "Disponible"
                                  ? "success"
                                  : "warning"
                              }
                            />
                          </Box>
                          <Typography
                            variant="h6"
                            sx={{ mb: 1, fontSize: "1rem" }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2 }}
                          >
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
                          <Button size="small" color="secondary">
                            Voir les offres
                          </Button>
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
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography>Vues de profil</Typography>
                    <Typography sx={{ fontWeight: "bold" }}>47</Typography>
                  </Box>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography>Offres reçues</Typography>
                    <Typography sx={{ fontWeight: "bold" }}>12</Typography>
                  </Box>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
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

export default ProfileDashboard;
