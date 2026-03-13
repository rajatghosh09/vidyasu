import { NavLink } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import CategoryIcon from '@mui/icons-material/Category';
import LibraryBooksOutlinedIcon from "@mui/icons-material/LibraryBooksOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import ContactPageIcon from '@mui/icons-material/ContactPage';
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";


const links = [
    {label: "Dashboard", path: "/admin", icon: <DashboardOutlinedIcon fontSize="small" />},
    {label: "Category", path: "/admin/category", icon: <CategoryIcon fontSize="small" />},
    {label: "Course", path: "/admin/course", icon: <LibraryBooksOutlinedIcon fontSize="small" />},
    {label: "Blog", path: "/admin/blog", icon: <EditNoteOutlinedIcon fontSize="small" />},
    {label: "Contact", path: "/admin/contact", icon: <ContactPageIcon fontSize="small" />},
    {label: "Order", path: "/admin/order", icon: <ShoppingCartOutlinedIcon fontSize="small" />},
    {label: "Leadership", path: "/admin/leadership", icon: <GroupsOutlinedIcon fontSize="small" />},
];

const AdminSidebar = () => {
    return (
        <Box
            sx={{
                width: 240,
                bgcolor: "background.paper",
                borderRight: "1px solid #E0E0E0",
                minHeight: "100%",
                pt: 2,
            }}
        >
            <Stack spacing={1} px={2}>
                {links.map((link) => (
                    <Box
                        key={link.path}
                        component={NavLink}
                        to={link.path}
                        end={link.path === "/admin"}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                            px: 2,
                            py: 1.2,
                            borderRadius: 2,
                            textDecoration: "none",
                            color: "text.secondary",
                            fontWeight: 500,
                            transition: "all 0.2s ease",

                            "&:hover": {
                                bgcolor: "secondary.main",
                            },

                            "&.active": {
                                bgcolor: "secondary.main",
                                color: "primary.main",
                                fontWeight: 600,

                                "& svg": {
                                    color: "primary.main",
                                },
                            },
                        }}
                    >
                        {link.icon}

                        <Typography variant="body1" sx={{ color: "inherit" }}>
                            {link.label}
                        </Typography>
                    </Box>
                ))}
            </Stack>
        </Box>
    );
};

export default AdminSidebar;
