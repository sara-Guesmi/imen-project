import {
  Typography,
  Container,
  Box,
  Grid,
  IconButton,
  Divider,
  Link,
} from "@mui/material";
import {
  People,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  GitHub,
} from "@mui/icons-material";

function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#0f172a",
        py: 8,
        borderTop: "1px solid #1e293b",
        mt: "auto",
        background: `linear-gradient(135deg, 
          #0f172a 0%, 
          #1e293b 50%, 
          #0f172a 100%)`,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 20% 20%, 
            rgba(59, 130, 246, 0.1) 0%, 
            transparent 50%),
          radial-gradient(circle at 80% 80%, 
            rgba(139, 92, 246, 0.1) 0%, 
            transparent 50%)`,
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={5}>
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  background:
                    "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mr: 2,
                  boxShadow: "0 4px 20px rgba(59, 130, 246, 0.3)",
                }}
              >
                <People sx={{ fontSize: 24, color: "white" }} />
              </Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: "bold",
                  background:
                    "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                  backgroundClip: "text",
                  color: "transparent",
                  fontFamily: '"Inter", "Roboto", sans-serif',
                }}
              >
                SwapStudy
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{
                color: "#94a3b8",
                mb: 4,
                lineHeight: 1.7,
                fontSize: "1.1rem",
              }}
            >
              Empowering students to trade smart and live better. Join thousands
              of students building a sustainable community through smart
              exchanges.
            </Typography>

            {/* Social Media Links */}
            <Box sx={{ display: "flex", gap: 1.5 }}>
              {[
                { Icon: Facebook, color: "#1877f2" },
                { Icon: Twitter, color: "#1da1f2" },
                { Icon: Instagram, color: "#e4405f" },
                { Icon: LinkedIn, color: "#0077b5" },
                { Icon: GitHub, color: "#333" },
              ].map(({ Icon, color }, index) => (
                <IconButton
                  key={index}
                  sx={{
                    color: "#64748b",
                    bgcolor: "#1e293b",
                    width: 48,
                    height: 48,
                    "&:hover": {
                      color: "white",
                      bgcolor: color,
                      transform: "scale(1.1) translateY(-2px)",
                      boxShadow: `0 8px 25px ${color}30`,
                    },
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    border: "1px solid #334155",
                  }}
                >
                  <Icon sx={{ fontSize: 20 }} />
                </IconButton>
              ))}
            </Box>
          </Grid>
          <Box sx={{ width: "100%", maxWidth: "1200px", mx: "auto", px: 2 }}>
            <Grid container spacing={2} sx={{ justifyContent: "space-around" }}>
              {/* Links Sect             
ions */}
              {[
                {
                  title: "Platform",
                  items: [
                    "How it Works",
                    "Safety Guidelines",
                    "Community",
                    "Categories",
                    "Mobile App",
                  ],
                },
                {
                  title: "Support",
                  items: [
                    "Help Center",
                    "Contact Us",
                    "Report Issue",
                    "FAQ",
                    "Status",
                  ],
                },
                {
                  title: "Company",
                  items: ["About Us", "Careers", "Press", "Blog", "Partners"],
                },
              ].map((section, index) => (
                <Grid item xs={12} sm={6} md={6} key={index}>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 3,
                      fontWeight: "bold",
                      color: "#f1f5f9",
                      fontSize: "1.2rem",
                      fontFamily: '"Inter", "Roboto", sans-serif',
                    }}
                  >
                    {section.title}
                  </Typography>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                  >
                    {section.items.map((item) => (
                      <Link
                        key={item}
                        href="#"
                        variant="body2"
                        sx={{
                          color: "#94a3b8",
                          textDecoration: "none",
                          fontSize: "1rem",
                          transition: "all 0.2s ease",
                          position: "relative",
                          "&:hover": {
                            color: "#3b82f6",
                            transform: "translateX(4px)",
                            "&::before": {
                              width: "20px",
                            },
                          },
                          "&::before": {
                            content: '""',
                            position: "absolute",
                            left: "-24px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "0px",
                            height: "2px",
                            bgcolor: "#3b82f6",
                            transition: "width 0.2s ease",
                          },
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        <Divider
          sx={{
            my: 6,
            borderColor: "#334155",
            background:
              "linear-gradient(90deg, transparent, #334155, transparent)",
          }}
        />

        {/* Bottom Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 3,
            pt: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "#64748b",
              fontSize: "1rem",
              fontWeight: "500",
            }}
          >
            © 2025 SwapStudy. All rights reserved.
          </Typography>

          <Box sx={{ display: "flex", gap: 4 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  variant="body2"
                  sx={{
                    color: "#94a3b8",
                    textDecoration: "none",
                    fontSize: "1rem",
                    fontWeight: "500",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "#3b82f6",
                      textDecoration: "underline",
                      textDecorationColor: "#3b82f6",
                    },
                  }}
                >
                  {item}
                </Link>
              )
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
