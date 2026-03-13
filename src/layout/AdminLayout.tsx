import { Outlet } from "react-router-dom"
import { Box } from "@mui/material"
import AdminTopbar from "../Admin/layout/AdminTopbar"
import AdminSidebar from "../Admin/layout/AdminSidebar"


const AdminLayout = () => {
    return (
        <>
            <Box minHeight="100vh" display="flex" flexDirection="column">
                <AdminTopbar />

                <Box display="flex" flex={1}>
                    <AdminSidebar />

                    <Box flex={1} p={3}>
                        <Outlet />
                    </Box>
                </Box>
            </Box>
        </>
    )
}

export default AdminLayout