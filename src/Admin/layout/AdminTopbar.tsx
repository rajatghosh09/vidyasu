import { AppBar, Box, Button, Stack, Toolbar, Typography, } from "@mui/material";
import LogoutOutlinedIcon from "@mui/icons-material/Logout";

import logo from "../../assets/images/logo.png";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../Hooks/utils/redux";
import { logout } from "../../Hooks/Redux-Toolkit/Slice/auth.slice";
import { toast } from "sonner";

const AdminTopbar = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    const handleLogout = () => {
        dispatch(logout())
        console.log("Logout clicked", logout);
        toast.success("logout successfully")
        navigate("/auth/login", {replace:true})
    };

    return (
        <AppBar position="sticky" elevation={0}>
            <Toolbar
                sx={{
                    justifyContent: "space-between",
                    minHeight: 64,
                    px: 3,
                }}
            >
                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                        component="img"
                        src={logo}
                        alt="Logo"
                        onClick={()=> navigate("/")}
                        sx={{
                            height: 32,
                            objectFit: "contain",
                        }}
                    />

                    <Typography variant="h6" sx={{
                        position: "absolute",
                        left: "50%",
                        transform: "translateX(-50%)",
                    }} >
                        Admin Panel
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                    {/* <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "primary.main",
                        }}
                    >
                        A
                    </Avatar> */}

                    <Button
                        variant="contained"
                        color="secondary"
                        startIcon={<LogoutOutlinedIcon />}
                        onClick={handleLogout}
                        sx={{
                            bgcolor: "primary.main",
                            "&:hover": {
                                bgcolor: "primary.dark",
                            },
                        }}
                    >
                        Logout
                    </Button>
                </Stack>
            </Toolbar>
        </AppBar>
    );
};

export default AdminTopbar;
