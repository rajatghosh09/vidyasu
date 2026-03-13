import { AppBar, Toolbar, Stack, Typography, Button, Box, } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { useAppDispatch, useAppSeletor } from "../../../Hooks/utils/redux";
import { logout } from "../../../Hooks/Redux-Toolkit/Slice/auth.slice";
import LogoutOutlinedIcon from "@mui/icons-material/Logout";
import { toast } from "sonner";



const menuItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Catagories", path: "/catagories" },
  { label: "Instructors", path: "/instructors" },
  { label: "Leadership", path: "/ourleadership" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];


const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { token } = useAppSeletor((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    console.log("Logout clicked", logout);
    toast.success("logout successfully")
    navigate("/", { replace: true })
  };
  return (
    <AppBar position="absolute" elevation={0} sx={{ mt: "32px", zIndex: 10 }}>
      <Toolbar sx={{ justifyContent: "space-evenly", px: 6 }}>
        <Box
          component={NavLink}
          to="/"
          sx={{ display: "flex", alignItems: "center" }}
        >
          <Box
            component="img"
            src={logo}
            alt="Vidyasu"
          />
        </Box>

        {/* Center Menu */}
        <Stack direction="row" spacing={4}>
          {menuItems.map((item) => (
            <Typography
              key={item.label}
              component={NavLink}
              to={item.path}
              sx={{
                fontSize: 14,
                color: "text.primary",
                textDecoration: "none",
                position: "relative",
                opacity: 0.8,

                "&.active": {
                  opacity: 1,
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: -10,
                    left: 0,
                    width: "100%",
                    height: "2px",
                    backgroundColor: "#fff",
                  },
                },

                "&:hover": {
                  opacity: 1,
                },
              }}
            >
              {item.label}
            </Typography>
          ))}
        </Stack>

        {/* Right Actions */}
        <Stack direction="row" spacing={1} alignItems="center">
          {token === true ? (
            <Button
              // variant="contained"
              variant="outlined"
              // color="secondary"
              startIcon={<LogoutOutlinedIcon />}
              onClick={handleLogout}
              sx={{
                color: "#fff",
                borderColor: "rgba(255,255,255,0.3)",
                px: 2,
                opacity: 0.8,
                "&:hover": { opacity: 1 },
              }}
            >
              Logout
            </Button>
          ) : (<>
            <Typography
              component={NavLink}
              to="/auth/login"
              sx={{
                fontSize: 14,
                color: "text.primary",
                textDecoration: "none",
                opacity: 0.8,
                "&:hover": { opacity: 1 },
              }}
            >
              Sign In
            </Typography>

            <Button
              component={NavLink}
              variant="outlined"
              to="/auth/signup"
              sx={{
                color: "#fff",
                borderColor: "rgba(255,255,255,0.3)",
                px: 2,
              }}
            >
              Register
            </Button>
          </>)}
          {/* <IconButton sx={{ color: "#fff" }}>
            <SearchIcon fontSize="small" />
          </IconButton> */}

          <Button
            variant="contained"
            component={NavLink}
            to="/catagories"
            sx={{
              bgcolor: "#2f2f2f",
              px: 2.5,
              "&:hover": {
                bgcolor: "#1f1f1f",
              },
            }}
          >
            Apply now
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
