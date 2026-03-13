import { Box, Button } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import logo from "../../../assets/images/logo.png";


const Navbar = () => {
    return (
        <Box
            sx={{
                height: 70,
                backgroundColor: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 6,
            }}
        >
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

            <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                    component={Link}
                    to="/auth/signup"
                    variant="contained"
                    sx={{
                        backgroundColor: "#fff",
                        color: "#000",
                        borderRadius: 20,
                        px: 3,
                    }}
                >
                    Sign Up
                </Button>

                <Button
                    component={Link}
                    to="/auth/login"
                    variant="contained"
                    sx={{
                        backgroundColor: "#fff",
                        color: "#000",
                        borderRadius: 20,
                        px: 3,
                    }}
                >
                    Log In
                </Button>
            </Box>
        </Box>
    );
};

export default Navbar;