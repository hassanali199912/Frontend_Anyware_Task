import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import QuizIcon from "@mui/icons-material/Quiz";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssessmentIcon from "@mui/icons-material/Assessment";
import CampaignIcon from "@mui/icons-material/Campaign";
import CloseIcon from "@mui/icons-material/Close";

// Sidebar width
const drawerWidth = 230;



interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isAdmin?: boolean;
}

const Sidebar = ({ isOpen = true, onClose, isAdmin = false }: SidebarProps) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleNavigate = useCallback(
    (path: string) => {
      navigate(path);
      // Close drawer on mobile after navigation
      if (isMobile && onClose) {
        onClose();
      }
    },
    [navigate, isMobile, onClose]
  );
  // Sidebar menu items
  const menuItems = [
    {
      text: "dashboard",
      icon: <HomeIcon />,
      path: "/dashboard",
    },
    ...(isAdmin ? [
      {
        text: "Manage Users",
        icon: <PersonIcon />,
        path: "/dashboard/manage-users",
      },
    ] : []),
    {
      text: "Quizes",
      icon: <QuizIcon />,
      path: "/dashboard/quizes",
    },
    {
      text: "Announcements",
      icon: <CampaignIcon />,
      path: "/dashboard/announcements",
    },
    {
      text: "courses",
      icon: <MenuBookIcon />,
      path: "/dashboard/temp-view",
    },
    {
      text: "gradebook",
      icon: <PersonIcon />,
      path: "/dashboard/temp-view",
    },
    {
      text: "performance",
      icon: <AssessmentIcon />,
      path: "/dashboard/temp-view",
    },
  ];


  // Style for gradient text
  const gradientTextStyle = {
    background: "linear-gradient(90deg, #00577E 0%, #00CCC6 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };

  const drawerContent = (
    <>
      {/* Logo */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 64,
          color: "white",
          p: 2,
        }}
      >
        <Typography
          variant="h5"
          component="h1"
          sx={{ fontWeight: "bold", letterSpacing: 1 }}
        >
          Anyware 
        </Typography>
        {isMobile && onClose && (
          <IconButton
            onClick={onClose}
            sx={{ color: "white" }}
            aria-label="close menu"
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      {/* Menu Items */}
      <Box
        sx={{
          height: "100%",
        }}
      >
        <List sx={{ p: 0, mt: 2 }}>
          {menuItems.map((item) => {
            return (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    py: 1.5,
                    pl: 3,
                    color: "white",
                    bgcolor: "transparent",
                    "&:hover": {
                      bgcolor: "white",
                      color: "#00577E",
                      "& .MuiListItemIcon-root": gradientTextStyle,
                      "& .MuiTypography-root": gradientTextStyle,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: "inherit",
                      minWidth: 40,
                      opacity: 0.9,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    sx={{ color: "inherit" }}
                    primaryTypographyProps={{
                      fontWeight: "medium",
                      fontSize: "0.95rem",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </>
  );

  return isMobile ? (
    <Drawer
      variant="temporary"
      open={isOpen}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile
      }}
      sx={{
        display: { xs: "block", md: "none" },
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "none",
          zIndex: theme.zIndex.drawer,
          background:
            "linear-gradient(180deg,rgb(6, 82, 107) 0%,rgb(17, 130, 159) 100%)",
        },
      }}
    >
      {drawerContent}
    </Drawer>
  ) : (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: "none", md: "block" },
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "none",
          zIndex: theme.zIndex.drawer,
          background:
            "linear-gradient(180deg,rgb(6, 82, 107) 0%,rgb(17, 130, 159) 100%)",
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;
