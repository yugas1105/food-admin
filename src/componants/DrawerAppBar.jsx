import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ReviewsIcon from "@mui/icons-material/Reviews";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import FastfoodIcon from "@mui/icons-material/Fastfood";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DrawerAppBar = () => {
  let navigator = useNavigate();
  const [isDrawerOpen, setisDrawerOpen] = useState(false);

  let openDrawer = () => {
    setisDrawerOpen(true);
  };

  let closeDrawer = () => {
    setisDrawerOpen(false);
  };

  const menuItems = [
    {
      title: "Dashboard",
      icon: <DashboardIcon />,
      path: "/",
    },
    {
      title: "Add Dish",
      icon: <AddCircleIcon />,
      path: "/addDish",
    },
    {
      title: "All Dishes",
      icon: <FastfoodIcon />,
      path: "/alldishes",
    },
    {
      title: "Orders",
      icon: <ShoppingCartIcon />,
      path: "/orders",
    },
    {
      title: "Reviews",
      icon: <ReviewsIcon />,
      path: "/reviews",
    },
    {
      title: "Customers",
      icon: <AccountBoxIcon />,
      path: "/customers",
    },
  ];

  return (
    <>
      {/* Admin AppBar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "linear-gradient(135deg, #59351F, #7A321C)",
          color: "#fff",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 4px 15px rgba(61, 35, 20, 0.18)",
        }}
      >
        <Toolbar sx={{ minHeight: "68px !important" }}>
          {/* Menu Button */}
          <IconButton
            onClick={openDrawer}
            edge="start"
            color="inherit"
            sx={{
              mr: 2,
              width: 43,
              height: 43,
              borderRadius: 2,
              backgroundColor: "rgba(255,255,255,0.10)",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.20)",
              },
            }}
          >
            <MenuIcon sx={{ fontSize: 27 }} />
          </IconButton>

          {/* Dashboard Title */}
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontFamily: "Poppins, sans-serif",
                letterSpacing: 0.3,
                color: "#fff",
              }}
            >
              Admin Dashboard
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "#FFD6B5",
                letterSpacing: 1,
                fontWeight: 500,
              }}
            >
              FOODKART MANAGEMENT
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Navigation Drawer */}
      <Drawer
        anchor="left"
        open={isDrawerOpen}
        onClose={closeDrawer}
        PaperProps={{
          sx: {
            width: 270,
            backgroundColor: "#FFF8F0",
            borderTopRightRadius: 18,
            borderBottomRightRadius: 18,
            border: "none",
            boxShadow: "8px 0 30px rgba(89, 53, 31, 0.12)",
          },
        }}
      >
        {/* Drawer Header */}
        <Box
          sx={{
            px: 3,
            pt: 3,
            pb: 2.5,
            background: "linear-gradient(135deg, #59351F, #7A321C)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                backgroundColor: "#FFF0E2",
                color: "#E85D04",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <FastfoodIcon sx={{ fontSize: 30 }} />
            </Box>

            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  color: "#fff",
                  fontFamily: "Poppins, sans-serif",
                }}
              >
                Food
                <Box component="span" sx={{ color: "#FFBA08" }}>
                  Kart
                </Box>
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: "#FFD6B5",
                  letterSpacing: 1,
                }}
              >
                ADMIN PANEL
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#F3E1D1" }} />

        {/* Drawer Menu */}
        <Box sx={{ px: 1.5, py: 2 }}>
          <Typography
            variant="caption"
            sx={{
              px: 2,
              color: "#8B6B58",
              fontWeight: 800,
              letterSpacing: 1.2,
            }}
          >
            MAIN MENU
          </Typography>

          <List sx={{ mt: 1 }}>
            {menuItems.map((item) => (
              <ListItem
                key={item.title}
                disablePadding
                onClick={() => {
                  navigator(item.path);
                  closeDrawer();
                }}
                sx={{
                  mb: 0.8,
                  borderRadius: 2.5,
                  cursor: "pointer",
                  color: "#59351F",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: "#FFF0E2",
                    color: "#E85D04",
                    transform: "translateX(4px)",
                  },
                  "&:hover .MuiListItemIcon-root": {
                    color: "#E85D04",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 42,
                    pl: 1.5,
                    color: "#8B6B58",
                    transition: "0.25s ease",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.title}
                  primaryTypographyProps={{
                    fontSize: 15,
                    fontWeight: 600,
                    fontFamily: "Poppins, sans-serif",
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>

        <Box sx={{ mt: "auto", px: 3, py: 2 }}>
          <Divider sx={{ borderColor: "#F3E1D1", mb: 2 }} />

          <Typography
            variant="caption"
            sx={{
              display: "block",
              textAlign: "center",
              color: "#8B6B58",
            }}
          >
            © {new Date().getFullYear()} FoodKart
          </Typography>
        </Box>
      </Drawer>
    </>
  );
};

export default DrawerAppBar;
